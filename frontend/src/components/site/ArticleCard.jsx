import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { categoryLabel, formatDate, readingTimeLabel } from "@/lib/content";
import { ARTICLE } from "@/constants/testIds";

export const ArticleCard = ({ article }) => {
    if (!article) return null;
    return (
        <Card className="group overflow-hidden rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] shadow-none transition-shadow duration-150 hover:shadow-[var(--shadow-1)] dark:hover:shadow-[var(--shadow-1-dark)]">
            <Link
                to={`/article/${article.slug}`}
                data-testid={`${ARTICLE.cardLinkPrefix}-${article.slug}`}
                className="block"
            >
                <div className="overflow-hidden rounded-t-[calc(var(--radius-md)-1px)] border-b border-[color:var(--nc-border)]">
                    <div className="aspect-[16/9] w-full bg-[color:var(--nc-surface-2)]">
                        <img
                            src={article.image_url}
                            alt={article.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                    </div>
                </div>
                <div className="p-4">
                    <div className="flex items-center gap-2">
                        <Badge
                            variant="secondary"
                            className="rounded-full border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] text-[11px] font-medium text-[color:var(--nc-link)]"
                        >
                            {categoryLabel(article.category)}
                        </Badge>
                        {article.trending && (
                            <span className="text-[11px] font-medium text-[color:var(--nc-warning)]">Trending</span>
                        )}
                    </div>
                    <h3 className="mt-3 font-[family:var(--font-serif)] text-lg leading-snug tracking-[-0.01em] text-[color:var(--nc-text)] group-hover:text-[color:var(--nc-link)] transition-colors">
                        {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[color:var(--nc-text-muted)]">
                        {article.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-[color:var(--nc-text-faint)]">
                        <span>{formatDate(article.created_at)}</span>
                        <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {readingTimeLabel(article.reading_time)}
                        </span>
                    </div>
                </div>
            </Link>
        </Card>
    );
};

export const CompactArticleRow = ({ article, index }) => {
    if (!article) return null;
    return (
        <Link
            to={`/article/${article.slug}`}
            data-testid={`${ARTICLE.cardLinkPrefix}-${article.slug}`}
            className="flex gap-3 group"
        >
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)]">
                <img
                    src={article.image_url}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                />
                {typeof index === "number" && (
                    <span className="absolute left-1 top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[color:var(--nc-bg-canvas)]/90 px-1 text-[10px] font-semibold text-[color:var(--nc-link)] border border-[color:var(--nc-border)]">
                        {index + 1}
                    </span>
                )}
            </div>
            <div className="min-w-0">
                <p className="text-sm font-medium leading-snug text-[color:var(--nc-text)] group-hover:text-[color:var(--nc-link)] transition-colors line-clamp-2 font-[family:var(--font-serif)]">
                    {article.title}
                </p>
                <p className="mt-1 text-xs text-[color:var(--nc-text-faint)]">
                    {categoryLabel(article.category)} · {readingTimeLabel(article.reading_time)}
                </p>
            </div>
        </Link>
    );
};

export const ArticleCardSkeleton = () => (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)]" data-testid="loading-skeleton">
        <div className="aspect-[16/9] w-full animate-pulse bg-[color:var(--nc-surface-2)]" />
        <div className="p-4 space-y-3">
            <div className="h-3 w-20 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
            <div className="h-4 w-full animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-[color:var(--nc-surface-2)]" />
        </div>
    </div>
);
