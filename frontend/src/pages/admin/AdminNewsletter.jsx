import { useEffect, useState } from "react";
import { api, Endpoints } from "@/lib/api";
import { formatDate } from "@/lib/content";
import { toast } from "sonner";

export default function AdminNewsletter() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(Endpoints.adminNewsletter)
            .then((res) => setItems(res.data || []))
            .catch(() => toast.error("Failed to load subscribers"))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <div className="mb-6">
                <h1 className="font-[family:var(--font-serif)] text-2xl md:text-3xl">Newsletter Subscribers</h1>
                <p className="mt-1 text-sm text-[color:var(--nc-text-muted)]">All emails captured by the homepage subscribe form.</p>
            </div>
            <div className="rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] overflow-hidden">
                {loading ? (
                    <p className="p-6 text-sm text-[color:var(--nc-text-muted)]">Loading…</p>
                ) : items.length === 0 ? (
                    <p className="p-6 text-sm text-[color:var(--nc-text-muted)]">No subscribers yet.</p>
                ) : (
                    <table className="w-full text-sm">
                        <thead className="bg-[color:var(--nc-bg-subtle)] text-left">
                            <tr>
                                <th className="px-4 py-3 font-medium">Email</th>
                                <th className="px-4 py-3 font-medium w-[200px]">Subscribed</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((s) => (
                                <tr key={s.id} className="border-t border-[color:var(--nc-border)] hover:bg-[color:var(--nc-bg-subtle)]">
                                    <td className="px-4 py-3 font-medium">{s.email}</td>
                                    <td className="px-4 py-3 text-[color:var(--nc-text-muted)]">{formatDate(s.created_at)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
