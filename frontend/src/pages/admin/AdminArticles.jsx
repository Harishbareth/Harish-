import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { api, Endpoints } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";
import { Plus, Edit3, Trash2, ExternalLink, Star, TrendingUp, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDate, categoryLabel } from "@/lib/content";
import ArticleEditor from "./ArticleEditor";

export default function AdminArticles() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [editorOpen, setEditorOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [confirmDelete, setConfirmDelete] = useState(null);

    const load = useCallback(async () => {
        try {
            setLoading(true);
            const { data } = await api.get(Endpoints.adminArticles, { params: { page, limit: 25 } });
            setData(data);
        } catch (e) {
            toast.error("Failed to load articles");
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => { load(); }, [load]);

    const openCreate = () => { setEditing(null); setEditorOpen(true); };
    const openEdit = (a) => { setEditing(a); setEditorOpen(true); };

    const handleSaved = () => { setEditorOpen(false); load(); };

    const doDelete = async () => {
        if (!confirmDelete) return;
        try {
            await api.delete(Endpoints.adminArticle(confirmDelete.id));
            toast.success("Article deleted");
            setConfirmDelete(null);
            load();
        } catch (e) {
            toast.error(e?.response?.data?.detail || "Delete failed");
        }
    };

    const items = data?.items || [];
    const pages = data?.pages || 1;

    return (
        <div>
            <div className="flex items-end justify-between gap-3 mb-6">
                <div>
                    <h1 className="font-[family:var(--font-serif)] text-2xl md:text-3xl">Articles</h1>
                    <p className="mt-1 text-sm text-[color:var(--nc-text-muted)]">Manage published and draft articles across all sections.</p>
                </div>
                <Button
                    data-testid={ADMIN.newArticle}
                    onClick={openCreate}
                    className="bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)]"
                >
                    <Plus className="mr-1 h-4 w-4" /> New article
                </Button>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] overflow-hidden">
                <Table data-testid={ADMIN.table}>
                    <TableHeader>
                        <TableRow className="bg-[color:var(--nc-bg-subtle)]">
                            <TableHead>Title</TableHead>
                            <TableHead className="w-[120px]">Category</TableHead>
                            <TableHead className="w-[90px]">Priority</TableHead>
                            <TableHead className="w-[100px]">Views</TableHead>
                            <TableHead className="w-[130px]">Created</TableHead>
                            <TableHead className="w-[120px]">Status</TableHead>
                            <TableHead className="w-[150px] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell colSpan={7} className="text-center text-sm text-[color:var(--nc-text-muted)] py-8">Loading…</TableCell></TableRow>
                        ) : items.length === 0 ? (
                            <TableRow><TableCell colSpan={7} className="text-center text-sm text-[color:var(--nc-text-muted)] py-8">No articles yet.</TableCell></TableRow>
                        ) : (
                            items.map((a) => (
                                <TableRow key={a.id} className="hover:bg-[color:var(--nc-bg-subtle)]">
                                    <TableCell>
                                        <div className="flex items-start gap-3">
                                            <div className="h-12 w-16 shrink-0 overflow-hidden rounded-md border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)]">
                                                {a.image_url && <img src={a.image_url} alt="" className="h-full w-full object-cover" />}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-medium text-sm leading-snug line-clamp-2">{a.title}</p>
                                                <p className="text-xs text-[color:var(--nc-text-faint)] font-mono mt-1 truncate">/{a.slug}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="rounded-full border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] text-[color:var(--nc-link)]">
                                            {categoryLabel(a.category)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {a.priority > 0 ? (
                                            <span className="inline-flex items-center justify-center min-w-7 h-7 rounded-md bg-[color:var(--nc-primary)]/10 text-[color:var(--nc-link)] border border-[color:var(--nc-primary)]/30 px-2 text-xs font-semibold">
                                                #{a.priority}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-[color:var(--nc-text-faint)]">—</span>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <span className="inline-flex items-center gap-1 text-sm font-mono text-[color:var(--nc-text-muted)]">
                                            <Eye className="h-3.5 w-3.5" />
                                            {Number(a.views || 0).toLocaleString()}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-sm text-[color:var(--nc-text-muted)]">{formatDate(a.created_at)}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            <Badge className={a.published ? "bg-[color:var(--nc-success)]/10 text-[color:var(--nc-success)] border-[color:var(--nc-success)]/30 border" : "bg-[color:var(--nc-surface-2)] text-[color:var(--nc-text-muted)] border border-[color:var(--nc-border)]"}>
                                                {a.published ? "Published" : "Draft"}
                                            </Badge>
                                            {a.featured && (
                                                <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                                                    <Star className="h-3 w-3 mr-1" /> Featured
                                                </Badge>
                                            )}
                                            {a.trending && (
                                                <Badge className="bg-blue-500/10 text-[color:var(--nc-link)] border border-blue-500/30">
                                                    <TrendingUp className="h-3 w-3 mr-1" /> Trending
                                                </Badge>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <Link to={`/article/${a.slug}`} target="_blank" aria-label="Open article">
                                                <Button variant="ghost" size="icon" className="hover:bg-[color:var(--nc-bg-subtle)]"><ExternalLink className="h-4 w-4" /></Button>
                                            </Link>
                                            <Button
                                                data-testid={`${ADMIN.rowEditPrefix}-${a.id}`}
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => openEdit(a)}
                                                aria-label="Edit article"
                                                className="hover:bg-[color:var(--nc-bg-subtle)]"
                                            >
                                                <Edit3 className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                data-testid={`${ADMIN.rowDeletePrefix}-${a.id}`}
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => setConfirmDelete(a)}
                                                aria-label="Delete article"
                                                className="hover:bg-[color:var(--nc-bg-subtle)] text-[color:var(--nc-danger)]"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {pages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-2">
                    <Button variant="secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}
                        className="bg-[color:var(--nc-surface-2)] border border-[color:var(--nc-border)]">Previous</Button>
                    <span className="text-sm text-[color:var(--nc-text-muted)] px-2">Page {page} of {pages}</span>
                    <Button variant="secondary" disabled={page >= pages} onClick={() => setPage((p) => p + 1)}
                        className="bg-[color:var(--nc-surface-2)] border border-[color:var(--nc-border)]">Next</Button>
                </div>
            )}

            <ArticleEditor
                open={editorOpen}
                onOpenChange={setEditorOpen}
                article={editing}
                onSaved={handleSaved}
            />

            <Dialog open={!!confirmDelete} onOpenChange={(v) => !v && setConfirmDelete(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete article?</DialogTitle>
                        <DialogDescription>
                            This will permanently delete “{confirmDelete?.title}”. This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="secondary" onClick={() => setConfirmDelete(null)} className="bg-[color:var(--nc-surface-2)] border border-[color:var(--nc-border)]">Cancel</Button>
                        <Button data-testid={ADMIN.confirmDelete} onClick={doDelete} className="bg-[color:var(--nc-danger)] text-white hover:opacity-90">
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
