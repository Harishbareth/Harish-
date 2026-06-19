import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, Endpoints } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";
import { toast } from "sonner";
import { Eye, FileText, Users, Mail, ExternalLink } from "lucide-react";
import { categoryLabel } from "@/lib/content";

export default function AdminAnalytics() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(Endpoints.adminAnalytics)
            .then((res) => setData(res.data))
            .catch(() => toast.error("Failed to load analytics"))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <p className="text-sm text-[color:var(--nc-text-muted)]">Loading…</p>;
    }
    if (!data) {
        return <p className="text-sm text-[color:var(--nc-text-muted)]">No data available.</p>;
    }

    return (
        <div>
            <div className="mb-6">
                <h1 className="font-[family:var(--font-serif)] text-2xl md:text-3xl">Analytics</h1>
                <p className="mt-1 text-sm text-[color:var(--nc-text-muted)]">Page views and the most-read articles across the site.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Stat label="Total page views" value={data.total_views} icon={<Eye className="h-4 w-4" />} testid={ADMIN.analyticsTotalViews} />
                <Stat label="Total articles" value={data.total_articles} icon={<FileText className="h-4 w-4" />} testid={ADMIN.analyticsTotalArticles} />
                <Stat label="Newsletter subscribers" value={data.newsletter_subscribers} icon={<Users className="h-4 w-4" />} />
                <Stat label="Contact messages" value={data.contact_messages} icon={<Mail className="h-4 w-4" />} />
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {Object.entries(data.by_category || {}).map(([cat, v]) => (
                    <div key={cat} className="rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">{categoryLabel(cat)}</p>
                        <div className="mt-3 flex items-baseline justify-between">
                            <span className="font-[family:var(--font-serif)] text-3xl tracking-[-0.02em]">{v.views.toLocaleString()}</span>
                            <span className="text-xs text-[color:var(--nc-text-muted)]">views</span>
                        </div>
                        <p className="mt-1 text-xs text-[color:var(--nc-text-muted)]">{v.count} {v.count === 1 ? "article" : "articles"}</p>
                    </div>
                ))}
            </div>

            <section className="mt-10">
                <h2 className="font-[family:var(--font-serif)] text-xl mb-4">Most viewed articles</h2>
                <div className="rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] overflow-hidden">
                    <table data-testid={ADMIN.analyticsTopList} className="w-full text-sm">
                        <thead className="bg-[color:var(--nc-bg-subtle)] text-left">
                            <tr>
                                <th className="px-4 py-3 font-medium w-10">#</th>
                                <th className="px-4 py-3 font-medium">Article</th>
                                <th className="px-4 py-3 font-medium w-[140px]">Category</th>
                                <th className="px-4 py-3 font-medium w-[120px] text-right">Views</th>
                                <th className="px-4 py-3 font-medium w-12"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {(data.top_articles || []).length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-6 text-center text-[color:var(--nc-text-muted)]">No views yet.</td>
                                </tr>
                            ) : (
                                (data.top_articles || []).map((a, idx) => (
                                    <tr key={a.id} className="border-t border-[color:var(--nc-border)] hover:bg-[color:var(--nc-bg-subtle)]">
                                        <td className="px-4 py-3 text-[color:var(--nc-text-faint)]">{idx + 1}</td>
                                        <td className="px-4 py-3">
                                            <p className="font-medium leading-snug line-clamp-2">{a.title}</p>
                                        </td>
                                        <td className="px-4 py-3 text-[color:var(--nc-text-muted)]">{categoryLabel(a.category)}</td>
                                        <td className="px-4 py-3 text-right font-mono text-sm">{Number(a.views || 0).toLocaleString()}</td>
                                        <td className="px-4 py-3">
                                            <Link to={`/article/${a.slug}`} target="_blank" className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-[color:var(--nc-bg-subtle)] text-[color:var(--nc-text-muted)]">
                                                <ExternalLink className="h-3.5 w-3.5" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

const Stat = ({ label, value, icon, testid }) => (
    <div data-testid={testid} className="rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[color:var(--nc-surface-2)] text-[color:var(--nc-link)] border border-[color:var(--nc-border)]">{icon}</span>
            {label}
        </div>
        <p className="mt-3 font-[family:var(--font-serif)] text-3xl tracking-[-0.02em]">{Number(value || 0).toLocaleString()}</p>
    </div>
);
