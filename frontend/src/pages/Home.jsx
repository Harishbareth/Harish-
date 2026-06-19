import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Newspaper } from "lucide-react";
import { api, Endpoints } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArticleCard, ArticleCardSkeleton, CompactArticleRow } from "@/components/site/ArticleCard";
import { NewsletterSection } from "@/components/site/NewsletterSection";
import { AdSlot } from "@/components/site/AdSlot";
import { Seo } from "@/components/site/Seo";
import { formatDate, readingTimeLabel, categoryLabel } from "@/lib/content";
import { HOME, ARTICLE } from "@/constants/testIds";

const SectionHeader = ({ kicker, title, link }) => (
    <div className="flex items-end justify-between gap-4 mb-5">
        <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">{kicker}</p>
            <h2 className="mt-1 font-[family:var(--font-serif)] text-2xl md:text-3xl tracking-[-0.01em] text-[color:var(--nc-text)]">
                {title}
            </h2>
        </div>
        {link && (
            <Link to={link.to} className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--nc-link)] hover:text-[color:var(--nc-link-hover)] transition-colors">
                {link.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
        )}
    </div>
);

export default function HomePage() {
    const [featured, setFeatured] = useState(null);
    const [trending, setTrending] = useState([]);
    const [aiNews, setAINews] = useState([]);
    const [aiTools, setAITools] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        async function load() {
            try {
                setLoading(true);
                const [f, t, n, tools] = await Promise.all([
                    api.get(Endpoints.featured),
                    api.get(Endpoints.articles, { params: { category: "trending", limit: 6 } }),
                    api.get(Endpoints.articles, { params: { category: "ai-news", limit: 6 } }),
                    api.get(Endpoints.articles, { params: { category: "ai-tools", limit: 6 } }),
                ]);
                if (cancelled) return;
                setFeatured(f.data);
                setTrending(t.data.items || []);
                setAINews(n.data.items || []);
                setAITools(tools.data.items || []);
            } catch (e) {
                console.error("Home load error", e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        load();
        return () => { cancelled = true; };
    }, []);

    const trendingMain = trending[0] || aiNews[0];
    const trendingList = trending.slice(0, 5);

    return (
        <div className="nc-container py-8 md:py-12">
            <Seo title="Home" description="NewsCop — the pulse of trending news, AI industry updates, and the AI tools shaping how we work." />

            {/* Hero */}
            <section data-testid={HOME.heroContainer} aria-label="Featured story" className="mb-12 md:mb-16">
                {loading || !featured ? (
                    <div className="grid gap-5 md:grid-cols-12 md:gap-6">
                        <div className="md:col-span-7 aspect-[16/10] animate-pulse rounded-[var(--radius-lg)] bg-[color:var(--nc-surface-2)]" />
                        <div className="md:col-span-5 rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-6 space-y-4">
                            <div className="h-3 w-24 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                            <div className="h-8 w-3/4 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                            <div className="h-4 w-full animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                            <div className="h-4 w-5/6 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
                        </div>
                    </div>
                ) : (
                    <article className="grid gap-5 md:grid-cols-12 md:gap-6">
                        <Link
                            to={`/article/${featured.slug}`}
                            data-testid={`${ARTICLE.cardLinkPrefix}-${featured.slug}`}
                            className="md:col-span-7 overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] block group"
                        >
                            <div className="aspect-[16/10] w-full bg-[color:var(--nc-surface-2)]">
                                <img
                                    src={featured.image_url}
                                    alt={featured.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                />
                            </div>
                        </Link>
                        <div className="md:col-span-5 flex flex-col justify-between rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-6 md:p-7">
                            <div>
                                <div className="flex items-center gap-2">
                                    <Badge variant="secondary" className="rounded-full border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] text-[11px] font-medium text-[color:var(--nc-link)]">
                                        {categoryLabel(featured.category)}
                                    </Badge>
                                    <span className="text-[11px] font-medium text-[color:var(--nc-warning)]">Featured</span>
                                </div>
                                <h1 className="mt-4 font-[family:var(--font-serif)] text-3xl md:text-4xl lg:text-5xl tracking-[-0.02em] text-[color:var(--nc-text)]">
                                    {featured.title}
                                </h1>
                                <p className="mt-4 text-base text-[color:var(--nc-text-muted)] line-clamp-3">
                                    {featured.excerpt}
                                </p>
                                <div className="mt-5 flex items-center gap-3 text-xs text-[color:var(--nc-text-faint)]">
                                    <span>{featured.author}</span>
                                    <span aria-hidden>·</span>
                                    <span>{formatDate(featured.created_at)}</span>
                                    <span aria-hidden>·</span>
                                    <span className="inline-flex items-center gap-1">
                                        <Clock className="h-3.5 w-3.5" />
                                        {readingTimeLabel(featured.reading_time)}
                                    </span>
                                </div>
                            </div>
                            <div className="mt-6">
                                <Link to={`/article/${featured.slug}`}>
                                    <Button data-testid={HOME.heroReadButton} className="h-11 bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)] focus-visible:ring-2 focus-visible:ring-[color:var(--nc-focus-ring)]">
                                        Read story
                                        <ArrowRight className="ml-1 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </article>
                )}
            </section>

            {/* Trending */}
            <section data-testid={HOME.sectionTrending} aria-labelledby="sec-trending" className="mb-12 md:mb-16">
                <SectionHeader
                    kicker="Section"
                    title={<span id="sec-trending">Trending News &amp; Economy</span>}
                    link={{ to: "/category/trending", label: "All trending" }}
                />
                {loading ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2].map((i) => <ArticleCardSkeleton key={i} />)}
                    </div>
                ) : trending.length === 0 ? (
                    <EmptyState />
                ) : (
                    <div className="grid gap-6 md:grid-cols-12">
                        <div className="md:col-span-8">
                            {trendingMain && (
                                <div className="grid gap-4 md:grid-cols-2">
                                    <ArticleCard article={trendingMain} />
                                    {trending[1] && <ArticleCard article={trending[1]} />}
                                </div>
                            )}
                        </div>
                        <aside className="md:col-span-4 rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-4">
                            <h3 className="font-[family:var(--font-sans)] text-xs font-semibold uppercase tracking-wider text-[color:var(--nc-text-faint)] mb-3">
                                Today’s top reads
                            </h3>
                            <div className="space-y-4">
                                {trendingList.map((a, i) => (
                                    <CompactArticleRow key={a.id} article={a} index={i} />
                                ))}
                            </div>
                        </aside>
                    </div>
                )}
            </section>

            {/* AI News */}
            <section data-testid={HOME.sectionAINews} aria-labelledby="sec-ai-news" className="mb-12 md:mb-16">
                <SectionHeader
                    kicker="Section"
                    title={<span id="sec-ai-news">AI News &amp; Industry Updates</span>}
                    link={{ to: "/category/ai-news", label: "All AI news" }}
                />
                {loading ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2].map((i) => <ArticleCardSkeleton key={i} />)}
                    </div>
                ) : aiNews.length === 0 ? (
                    <EmptyState />
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {aiNews.slice(0, 3).map((a) => <ArticleCard key={a.id} article={a} />)}
                    </div>
                )}
            </section>

            {/* AI Tools */}
            <section data-testid={HOME.sectionAITools} aria-labelledby="sec-ai-tools" className="mb-12 md:mb-16">
                <SectionHeader
                    kicker="Section"
                    title={<span id="sec-ai-tools">AI Tools, Prompts &amp; Tutorials</span>}
                    link={{ to: "/category/ai-tools", label: "All AI tools" }}
                />
                {loading ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2].map((i) => <ArticleCardSkeleton key={i} />)}
                    </div>
                ) : aiTools.length === 0 ? (
                    <EmptyState />
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {aiTools.slice(0, 3).map((a) => <ArticleCard key={a.id} article={a} />)}
                    </div>
                )}
            </section>

            {/* Ad placeholder between content and newsletter */}
            <AdSlot slot="home-mid" className="mb-12 md:mb-16" height={120} label="Advertisement" />

            {/* Newsletter */}
            <NewsletterSection />
        </div>
    );
}

const EmptyState = () => (
    <div className="rounded-[var(--radius-md)] border border-dashed border-[color:var(--nc-border)] p-8 text-center text-sm text-[color:var(--nc-text-muted)]">
        <Newspaper className="mx-auto mb-2 h-6 w-6 text-[color:var(--nc-text-faint)]" />
        Nothing here yet. Check back soon.
    </div>
);
