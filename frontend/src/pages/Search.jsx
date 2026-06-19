import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { api, Endpoints } from "@/lib/api";
import { ArticleCard, ArticleCardSkeleton } from "@/components/site/ArticleCard";
import { Seo } from "@/components/site/Seo";
import { SearchIcon, X } from "lucide-react";
import { SEARCH } from "@/constants/testIds";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/content";

const FILTERS = [
    { slug: "", label: "All sections" },
    ...NAV_LINKS,
];

export default function SearchPage() {
    const [params, setParams] = useSearchParams();
    const q = params.get("q") || "";
    const category = params.get("category") || "";
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let cancelled = false;
        async function load() {
            if (!q.trim()) { setData(null); return; }
            try {
                setLoading(true);
                const reqParams = { q, limit: 24 };
                if (category) reqParams.category = category;
                const { data } = await api.get(Endpoints.search, { params: reqParams });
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
    }, [q, category]);

    const setCategory = (slug) => {
        const next = new URLSearchParams(params);
        if (slug) next.set("category", slug); else next.delete("category");
        setParams(next);
    };

    return (
        <div className="nc-container py-8 md:py-12">
            <Seo title={q ? `Search: ${q}` : "Search"} />
            <header className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">Search</p>
                <h1 className="mt-1 font-[family:var(--font-serif)] text-3xl md:text-4xl tracking-[-0.02em]">
                    {q ? <>Results for <span data-testid={SEARCH.query} className="text-[color:var(--nc-link)]">&ldquo;{q}&rdquo;</span></> : "Search NewsCop"}
                </h1>
                {data && (
                    <p className="mt-2 text-sm text-[color:var(--nc-text-muted)]">{data.total} {data.total === 1 ? "result" : "results"}</p>
                )}
            </header>

            {q && (
                <div
                    data-testid="search-category-filters"
                    className="mb-6 flex flex-wrap items-center gap-2"
                    role="tablist"
                    aria-label="Filter results by category"
                >
                    {FILTERS.map((f) => {
                        const active = (f.slug || "") === (category || "");
                        return (
                            <button
                                key={f.slug || "all"}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setCategory(f.slug)}
                                data-testid={`search-filter-${f.slug || "all"}`}
                                className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                                    active
                                        ? "border-[color:var(--nc-link)] bg-[color:var(--nc-primary)]/10 text-[color:var(--nc-link)]"
                                        : "border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-text)] hover:border-[color:var(--nc-border-strong)]"
                                }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                    {category && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setCategory("")}
                            className="h-7 px-2 text-xs text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-text)]"
                            data-testid="search-clear-category"
                            aria-label="Clear category filter"
                        >
                            <X className="h-3.5 w-3.5 mr-1" /> Clear filter
                        </Button>
                    )}
                </div>
            )}

            {!q ? (
                <div className="rounded-[var(--radius-md)] border border-dashed border-[color:var(--nc-border)] p-10 text-center">
                    <SearchIcon className="mx-auto h-6 w-6 text-[color:var(--nc-text-faint)]" />
                    <p className="mt-3 text-sm text-[color:var(--nc-text-muted)]">
                        Use the search box in the header to find stories.
                    </p>
                </div>
            ) : loading ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[0, 1, 2].map((i) => <ArticleCardSkeleton key={i} />)}
                </div>
            ) : !data || data.items.length === 0 ? (
                <div data-testid={SEARCH.empty} className="rounded-[var(--radius-md)] border border-dashed border-[color:var(--nc-border)] p-10 text-center text-sm text-[color:var(--nc-text-muted)]">
                    No results matched your search{category ? ` in ${NAV_LINKS.find((n) => n.slug === category)?.label || category}` : ""}. Try different keywords or browse our
                    {" "}<Link to="/category/trending" className="text-[color:var(--nc-link)] hover:underline">Trending</Link>,
                    {" "}<Link to="/category/ai-news" className="text-[color:var(--nc-link)] hover:underline">AI News</Link>, or
                    {" "}<Link to="/category/ai-tools" className="text-[color:var(--nc-link)] hover:underline">AI Tools</Link> sections.
                </div>
            ) : (
                <div data-testid={SEARCH.resultsList} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {data.items.map((a) => <ArticleCard key={a.id} article={a} />)}
                </div>
            )}
        </div>
    );
}
