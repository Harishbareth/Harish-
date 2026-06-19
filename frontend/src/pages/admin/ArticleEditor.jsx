import { useEffect, useState } from "react";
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
import { api, Endpoints } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";

const empty = {
    title: "",
    excerpt: "",
    content: "",
    category: "trending",
    tags: "",
    image_url: "",
    author: "NewsCop Editorial",
    reading_time: 4,
    featured: false,
    trending: false,
    published: true,
};

export default function ArticleEditor({ open, onOpenChange, article, onSaved }) {
    const [form, setForm] = useState(empty);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState({});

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
        setErrors(e);
        return Object.keys(e).length === 0;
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

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{article ? "Edit article" : "New article"}</DialogTitle>
                    <DialogDescription>Fill in the details. Slug is generated automatically from the title.</DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="a-title">Title</Label>
                        <Input
                            id="a-title"
                            data-testid={ADMIN.editorTitle}
                            value={form.title}
                            onChange={(e) => set("title", e.target.value)}
                            className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                        />
                        {errors.title && <p className="text-xs text-[color:var(--nc-danger)]">{errors.title}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="a-excerpt">Excerpt</Label>
                        <Textarea
                            id="a-excerpt"
                            data-testid={ADMIN.editorExcerpt}
                            rows={2}
                            value={form.excerpt}
                            onChange={(e) => set("excerpt", e.target.value)}
                            className="bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                        />
                        {errors.excerpt && <p className="text-xs text-[color:var(--nc-danger)]">{errors.excerpt}</p>}
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="a-cat">Category</Label>
                            <Select value={form.category} onValueChange={(v) => set("category", v)}>
                                <SelectTrigger data-testid={ADMIN.editorCategory} className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]">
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
                            <Label htmlFor="a-image">Image URL</Label>
                            <Input
                                id="a-image"
                                data-testid={ADMIN.editorImageUrl}
                                value={form.image_url}
                                onChange={(e) => set("image_url", e.target.value)}
                                placeholder="https://images.unsplash.com/…"
                                className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                            />
                        </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="a-tags">Tags (comma separated)</Label>
                            <Input
                                id="a-tags"
                                data-testid={ADMIN.editorTags}
                                value={form.tags}
                                onChange={(e) => set("tags", e.target.value)}
                                placeholder="ai, llm, tutorial"
                                className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="a-rt">Reading time (minutes)</Label>
                            <Input
                                id="a-rt"
                                type="number"
                                min={1}
                                value={form.reading_time}
                                onChange={(e) => set("reading_time", e.target.value)}
                                className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="a-author">Author</Label>
                        <Input
                            id="a-author"
                            value={form.author}
                            onChange={(e) => set("author", e.target.value)}
                            className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="a-content">Content</Label>
                        <Textarea
                            id="a-content"
                            data-testid={ADMIN.editorContent}
                            rows={9}
                            value={form.content}
                            onChange={(e) => set("content", e.target.value)}
                            placeholder="Body text. Use blank lines to separate paragraphs."
                            className="bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)] font-[family:var(--font-sans)]"
                        />
                        {errors.content && <p className="text-xs text-[color:var(--nc-danger)]">{errors.content}</p>}
                    </div>

                    <div className="grid gap-3 md:grid-cols-3 rounded-md border border-[color:var(--nc-border)] bg-[color:var(--nc-bg-subtle)] p-4">
                        <ToggleRow label="Published" value={form.published} onChange={(v) => set("published", v)} testid={ADMIN.editorPublished} />
                        <ToggleRow label="Featured (hero)" value={form.featured} onChange={(v) => set("featured", v)} testid={ADMIN.editorFeatured} />
                        <ToggleRow label="Trending" value={form.trending} onChange={(v) => set("trending", v)} testid={ADMIN.editorTrending} />
                    </div>

                    <DialogFooter>
                        <Button
                            data-testid={ADMIN.editorCancel}
                            type="button"
                            variant="secondary"
                            onClick={() => onOpenChange(false)}
                            className="bg-[color:var(--nc-surface-2)] border border-[color:var(--nc-border)]"
                        >
                            Cancel
                        </Button>
                        <Button
                            data-testid={ADMIN.editorSave}
                            type="submit"
                            disabled={saving}
                            className="bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)]"
                        >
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
