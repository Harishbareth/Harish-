import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { api, Endpoints } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ArticleCard, ArticleCardSkeleton } from "@/components/site/ArticleCard";
import { Seo } from "@/components/site/Seo";
import { CATEGORY_META } from "@/lib/content";
import { Newspaper } from "lucide-react";

export default function CategoryPage() {
    const { slug } = useParams();
    const meta = CATEGORY_META[slug];
    const [params, setParams] = useSearchParams();
    const page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        async function load() {
            if (!meta) return;
            try {
                setLoading(true);
                const { data } = await api.get(Endpoints.articles, {
                    params: { category: slug, page, limit: 12 },
                });
                if (!cancelled) setData(data);
            } catch (e) {
                console.error(e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        load();
        window.scrollTo({ top: 0, behavior: "instant" });
        return () => { cancelled = true; };
    }, [slug, page, meta]);

    if (!meta) {
        return (
            <div className="nc-container py-16 text-center">
                <Seo title="Category not found" />
                <Newspaper className="mx-auto h-8 w-8 text-[color:var(--nc-text-faint)]" />
                <h1 className="mt-3 font-[family:var(--font-serif)] text-2xl">Category not found</h1>
                <p className="mt-2 text-sm text-[color:var(--nc-text-muted)]">Try one of the sections in the navigation.</p>
                <Link to="/" className="mt-5 inline-block text-sm text-[color:var(--nc-link)] hover:text-[color:var(--nc-link-hover)]">Back to home</Link>
            </div>
        );
    }

    const items = data?.items || [];
    const pages = data?.pages || 1;

    return (
        <div className="nc-container py-8 md:py-12">
            <Seo title={meta.label} description={meta.description} />
            <header className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">Section</p>
                <h1 className="mt-1 font-[family:var(--font-serif)] text-3xl md:text-4xl tracking-[-0.02em] text-[color:var(--nc-text)]">
                    {meta.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-[color:var(--nc-text-muted)]">{meta.description}</p>
            </header>

            {loading ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[0, 1, 2, 3, 4, 5].map((i) => <ArticleCardSkeleton key={i} />)}
                </div>
            ) : items.length === 0 ? (
                <div className="rounded-[var(--radius-md)] border border-dashed border-[color:var(--nc-border)] p-10 text-center text-sm text-[color:var(--nc-text-muted)]">
                    No articles in this section yet.
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((a) => <ArticleCard key={a.id} article={a} />)}
                </div>
            )}

            {pages > 1 && (
                <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
                    <Button
                        variant="secondary"
                        disabled={page <= 1}
                        onClick={() => {
                            params.set("page", String(page - 1));
                            setParams(params);
                        }}
                        className="bg-[color:var(--nc-surface-2)] text-[color:var(--nc-text)] hover:bg-[color:var(--nc-bg-subtle)] border border-[color:var(--nc-border)]"
                    >
                        Previous
                    </Button>
                    <span className="px-3 text-sm text-[color:var(--nc-text-muted)]">Page {page} of {pages}</span>
                    <Button
                        variant="secondary"
                        disabled={page >= pages}
                        onClick={() => {
                            params.set("page", String(page + 1));
                            setParams(params);
                        }}
                        className="bg-[color:var(--nc-surface-2)] text-[color:var(--nc-text)] hover:bg-[color:var(--nc-bg-subtle)] border border-[color:var(--nc-border)]"
                    >
                        Next
                    </Button>
                </nav>
            )}
        </div>
    );
}
