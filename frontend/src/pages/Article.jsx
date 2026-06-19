import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api, Endpoints } from "@/lib/api";
import { Seo } from "@/components/site/Seo";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/site/ArticleCard";
import { ShareButtons } from "@/components/site/ShareButtons";
import { AdSlot } from "@/components/site/AdSlot";
import { formatDate, readingTimeLabel, categoryLabel } from "@/lib/content";
import { Clock, ChevronRight, Home as HomeIcon } from "lucide-react";
import { ARTICLE } from "@/constants/testIds";

export default function ArticlePage() {
    const { slug } = useParams();
    const [article, setArticle] = useState(null);
    const [related, setRelated] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        let cancelled = false;
        async function load() {
            try {
                setLoading(true);
                setNotFound(false);
                const [a, r] = await Promise.all([
                    api.get(Endpoints.article(slug)),
                    api.get(Endpoints.related(slug), { params: { limit: 3 } }),
                ]);
                if (cancelled) return;
                setArticle(a.data);
                setRelated(r.data || []);
            } catch (e) {
                if (e?.response?.status === 404) setNotFound(true);
                console.error(e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        load();
        window.scrollTo({ top: 0, behavior: "instant" });
        return () => { cancelled = true; };
    }, [slug]);

    if (loading) {
        return (
            <div className="nc-container py-10 md:py-14">
                <div className="mx-auto max-w-[760px] space-y-6" aria-hidden="true">
                    <div className="h-3 w-32 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                    <div className="h-10 w-3/4 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                    <div className="aspect-[16/9] w-full animate-pulse rounded-[var(--radius-lg)] bg-[color:var(--nc-surface-2)]" />
                    <div className="space-y-3">
                        <div className="h-4 w-full animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                        <div className="h-4 w-5/6 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                        <div className="h-4 w-2/3 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                    </div>
                </div>
            </div>
        );
    }

    if (notFound || !article) {
        return (
            <div className="nc-container py-16 text-center">
                <Seo title="Article not found" />
                <h1 className="font-[family:var(--font-serif)] text-3xl">Article not found</h1>
                <p className="mt-2 text-sm text-[color:var(--nc-text-muted)]">The story you&apos;re looking for may have moved.</p>
                <Link to="/" className="mt-5 inline-block text-sm text-[color:var(--nc-link)] hover:text-[color:var(--nc-link-hover)]">Back to home</Link>
            </div>
        );
    }

    return (
        <div className="nc-container py-10 md:py-14">
            <Seo title={article.title} description={article.excerpt} />
            <nav data-testid="article-breadcrumb" aria-label="Breadcrumb" className="mb-6 text-sm text-[color:var(--nc-text-muted)]">
                <ol className="flex items-center gap-2">
                    <li>
                        <Link to="/" className="inline-flex items-center gap-1 hover:text-[color:var(--nc-link)]">
                            <HomeIcon className="h-3.5 w-3.5" />
                            Home
                        </Link>
                    </li>
                    <ChevronRight className="h-3.5 w-3.5 text-[color:var(--nc-text-faint)]" />
                    <li>
                        <Link to={`/category/${article.category}`} className="hover:text-[color:var(--nc-link)]">
                            {categoryLabel(article.category)}
                        </Link>
                    </li>
                    <ChevronRight className="h-3.5 w-3.5 text-[color:var(--nc-text-faint)]" />
                    <li className="truncate text-[color:var(--nc-text)] max-w-[200px]">{article.title}</li>
                </ol>
            </nav>

            <article className="mx-auto max-w-[760px]">
                <Badge variant="secondary" className="rounded-full border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] text-[11px] font-medium text-[color:var(--nc-link)]">
                    {categoryLabel(article.category)}
                </Badge>
                <h1 data-testid={ARTICLE.title} className="mt-4 font-[family:var(--font-serif)] text-4xl md:text-5xl tracking-[-0.02em] text-[color:var(--nc-text)]">
                    {article.title}
                </h1>
                <p className="mt-4 text-lg text-[color:var(--nc-text-muted)] leading-relaxed">
                    {article.excerpt}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[color:var(--nc-text-faint)]">
                    <span className="font-medium text-[color:var(--nc-text-muted)]">{article.author}</span>
                    <span aria-hidden>·</span>
                    <span>{formatDate(article.created_at)}</span>
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {readingTimeLabel(article.reading_time)}
                    </span>
                </div>

                <div className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--nc-border)]">
                    <div className="aspect-[16/9] w-full bg-[color:var(--nc-surface-2)]">
                        <img src={article.image_url} alt={article.title} className="h-full w-full object-cover" />
                    </div>
                </div>

                <div
                    data-testid={ARTICLE.content}
                    className="nc-prose mt-8 space-y-5 text-[15.5px] md:text-base leading-7 md:leading-8 text-[color:var(--nc-text)]"
                >
                    {(article.content || "").split("\n\n").map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>

                {article.tags && article.tags.length > 0 && (
                    <div className="mt-10 flex flex-wrap gap-2">
                        {article.tags.map((t) => (
                            <span key={t} className="inline-flex items-center rounded-full border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] px-3 py-1 text-xs text-[color:var(--nc-text-muted)]">
                                #{t}
                            </span>
                        ))}
                    </div>
                )}

                <ShareButtons title={article.title} />
            </article>

            {/* Ad placeholder between article and related stories */}
            <div className="mx-auto max-w-[760px] mt-10">
                <AdSlot slot="article-inarticle" height={120} />
            </div>

            {related.length > 0 && (
                <section data-testid="article-related-section" className="mt-16">
                    <h2 className="font-[family:var(--font-serif)] text-2xl mb-5">Related stories</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {related.map((a) => <ArticleCard key={a.id} article={a} />)}
                    </div>
                </section>
            )}
        </div>
    );
}
