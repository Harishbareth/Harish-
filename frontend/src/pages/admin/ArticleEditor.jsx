import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { api, Endpoints, getAdminToken, API_BASE } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";
import axios from "axios";

const empty = {
    title: "",
    excerpt: "",
    content: "",
    category: "trending",
    tags: "",
    image_url: "",
    author: "NewsCop Editorial",
    reading_time: 4,
    priority: 0,
    featured: false,
    trending: false,
    published: true,
};

export default function ArticleEditor({ open, onOpenChange, article, onSaved }) {
    const [form, setForm] = useState(empty);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState({});
    const [uploading, setUploading] = useState(false);
    const fileRef = useRef(null);

    useEffect(() => {
        if (article) {
            setForm({
                title: article.title || "",
                excerpt: article.excerpt || "",
                content: article.content || "",
                category: article.category || "trending",
                tags: (article.tags || []).join(", "),
                image_url: article.image_url || "",
                author: article.author || "NewsCop Editorial",
                reading_time: article.reading_time || 4,
                priority: article.priority || 0,
                featured: !!article.featured,
                trending: !!article.trending,
                published: article.published !== false,
            });
        } else {
            setForm(empty);
        }
        setErrors({});
    }, [article, open]);

    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

    const validate = () => {
        const e = {};
        if (!form.title.trim()) e.title = "Title is required";
        if (!form.excerpt.trim()) e.excerpt = "Excerpt is required";
        if (!form.content.trim() || form.content.trim().length < 20) e.content = "Content must be at least 20 characters";
        if (!form.category) e.category = "Category is required";
        const p = parseInt(form.priority, 10);
        if (Number.isNaN(p) || p < 0) e.priority = "Priority must be 0 or higher";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleFile = async (file) => {
        if (!file) return;
        if (!/^image\/(jpeg|jpg|png|webp|gif)$/i.test(file.type)) {
            toast.error("Only JPG, PNG, WEBP, or GIF allowed");
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            toast.error("Image too large (max 2 MB)");
            return;
        }
        const fd = new FormData();
        fd.append("file", file);
        try {
            setUploading(true);
            const token = getAdminToken();
            // Use raw axios so we can attach the multipart correctly with the bearer
            const { data } = await axios.post(`${API_BASE}/admin/upload`, fd, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
                timeout: 30000,
            });
            set("image_url", data.image_url);
            toast.success("Image uploaded");
        } catch (err) {
            toast.error(err?.response?.data?.detail || "Upload failed");
        } finally {
            setUploading(false);
            if (fileRef.current) fileRef.current.value = "";
        }
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        const payload = {
            title: form.title.trim(),
            excerpt: form.excerpt.trim(),
            content: form.content.trim(),
            category: form.category,
            tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
            image_url: form.image_url.trim(),
            author: form.author.trim() || "NewsCop Editorial",
            reading_time: Math.max(1, parseInt(form.reading_time, 10) || 4),
            priority: Math.max(0, parseInt(form.priority, 10) || 0),
            featured: !!form.featured,
            trending: !!form.trending,
            published: !!form.published,
        };
        try {
            setSaving(true);
            if (article) {
                await api.put(Endpoints.adminArticle(article.id), payload);
                toast.success("Article updated");
            } else {
                await api.post(Endpoints.adminArticles, payload);
                toast.success("Article created");
            }
            onSaved && onSaved();
        } catch (err) {
            toast.error(err?.response?.data?.detail || "Save failed");
        } finally {
            setSaving(false);
        }
    };

    const inputBase = "h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]";

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{article ? "Edit article" : "New article"}</DialogTitle>
                    <DialogDescription>Slug is generated automatically from the title.</DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="a-title">Title</Label>
                        <Input id="a-title" data-testid={ADMIN.editorTitle} value={form.title}
                            onChange={(e) => set("title", e.target.value)} className={inputBase} />
                        {errors.title && <p className="text-xs text-[color:var(--nc-danger)]">{errors.title}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="a-excerpt">Short description (excerpt)</Label>
                        <Textarea id="a-excerpt" data-testid={ADMIN.editorExcerpt} rows={2} value={form.excerpt}
                            onChange={(e) => set("excerpt", e.target.value)}
                            className="bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]" />
                        {errors.excerpt && <p className="text-xs text-[color:var(--nc-danger)]">{errors.excerpt}</p>}
                    </div>

                    {/* Featured image: upload + URL */}
                    <div className="space-y-2">
                        <Label>Featured image</Label>
                        <div className="rounded-md border border-[color:var(--nc-border)] bg-[color:var(--nc-bg-subtle)] p-3">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                                <div
                                    data-testid={ADMIN.editorImagePreview}
                                    className="relative h-28 w-44 shrink-0 overflow-hidden rounded-md border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] flex items-center justify-center text-[color:var(--nc-text-faint)]"
                                >
                                    {form.image_url ? (
                                        <>
                                            <img src={form.image_url} alt="Preview" className="h-full w-full object-cover" />
                                            <button type="button" aria-label="Remove image" onClick={() => set("image_url", "")}
                                                className="absolute top-1 right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--nc-bg-canvas)]/90 text-[color:var(--nc-danger)] border border-[color:var(--nc-border)]">
                                                <X className="h-3.5 w-3.5" />
                                            </button>
                                        </>
                                    ) : (
                                        <ImageIcon className="h-6 w-6" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0 space-y-2">
                                    <input
                                        ref={fileRef}
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp,image/gif"
                                        onChange={(e) => handleFile(e.target.files?.[0])}
                                        data-testid={ADMIN.editorImageUpload}
                                        className="hidden"
                                    />
                                    <div className="flex flex-wrap gap-2">
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            disabled={uploading}
                                            onClick={() => fileRef.current?.click()}
                                            data-testid={ADMIN.editorImageUploadBtn}
                                            className="bg-[color:var(--nc-surface)] border border-[color:var(--nc-border)] hover:bg-[color:var(--nc-bg-subtle)]"
                                        >
                                            <Upload className="h-4 w-4 mr-1.5" />
                                            {uploading ? "Uploading…" : "Upload image"}
                                        </Button>
                                        <span className="text-xs text-[color:var(--nc-text-faint)] self-center">JPG / PNG / WEBP / GIF · max 2 MB</span>
                                    </div>
                                    <Input
                                        data-testid={ADMIN.editorImageUrl}
                                        value={form.image_url}
                                        onChange={(e) => set("image_url", e.target.value)}
                                        placeholder="…or paste an image URL"
                                        className="h-10 bg-[color:var(--nc-surface)] border-[color:var(--nc-border)] font-mono text-xs"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                            <Label htmlFor="a-cat">Category</Label>
                            <Select value={form.category} onValueChange={(v) => set("category", v)}>
                                <SelectTrigger data-testid={ADMIN.editorCategory} className={inputBase}>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="trending">Trending</SelectItem>
                                    <SelectItem value="ai-news">AI News</SelectItem>
                                    <SelectItem value="ai-tools">AI Tools</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="a-priority">Priority (0 = none, 1 = top)</Label>
                            <Input
                                id="a-priority"
                                data-testid={ADMIN.editorPriority}
                                type="number"
                                min={0}
                                value={form.priority}
                                onChange={(e) => set("priority", e.target.value)}
                                className={inputBase}
                            />
                            {errors.priority && <p className="text-xs text-[color:var(--nc-danger)]">{errors.priority}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="a-rt">Reading time (min)</Label>
                            <Input id="a-rt" type="number" min={1} value={form.reading_time}
                                onChange={(e) => set("reading_time", e.target.value)} className={inputBase} />
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="a-tags">Tags (comma separated)</Label>
                            <Input id="a-tags" data-testid={ADMIN.editorTags} value={form.tags}
                                onChange={(e) => set("tags", e.target.value)} placeholder="ai, llm, tutorial"
                                className={inputBase} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="a-author">Author</Label>
                            <Input id="a-author" value={form.author}
                                onChange={(e) => set("author", e.target.value)} className={inputBase} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="a-content">Content</Label>
                        <Textarea id="a-content" data-testid={ADMIN.editorContent} rows={9} value={form.content}
                            onChange={(e) => set("content", e.target.value)}
                            placeholder="Body text. Use blank lines to separate paragraphs."
                            className="bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)] font-[family:var(--font-sans)]" />
                        {errors.content && <p className="text-xs text-[color:var(--nc-danger)]">{errors.content}</p>}
                    </div>

                    <div className="grid gap-3 md:grid-cols-3 rounded-md border border-[color:var(--nc-border)] bg-[color:var(--nc-bg-subtle)] p-4">
                        <ToggleRow label="Publish (uncheck = draft)" value={form.published} onChange={(v) => set("published", v)} testid={ADMIN.editorPublished} />
                        <ToggleRow label="Featured (hero)" value={form.featured} onChange={(v) => set("featured", v)} testid={ADMIN.editorFeatured} />
                        <ToggleRow label="Trending" value={form.trending} onChange={(v) => set("trending", v)} testid={ADMIN.editorTrending} />
                    </div>

                    <DialogFooter>
                        <Button data-testid={ADMIN.editorCancel} type="button" variant="secondary"
                            onClick={() => onOpenChange(false)}
                            className="bg-[color:var(--nc-surface-2)] border border-[color:var(--nc-border)]">
                            Cancel
                        </Button>
                        <Button data-testid={ADMIN.editorSave} type="submit" disabled={saving}
                            className="bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)]">
                            {saving ? "Saving…" : article ? "Save changes" : "Create article"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

const ToggleRow = ({ label, value, onChange, testid }) => (
    <label className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium">{label}</span>
        <Switch data-testid={testid} checked={value} onCheckedChange={onChange} />
    </label>
);
