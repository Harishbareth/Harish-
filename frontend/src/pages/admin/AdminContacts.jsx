import { useEffect, useState } from "react";
import { api, Endpoints } from "@/lib/api";
import { formatDate } from "@/lib/content";
import { toast } from "sonner";

export default function AdminContacts() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(Endpoints.adminContacts)
            .then((res) => setItems(res.data || []))
            .catch(() => toast.error("Failed to load contact messages"))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <div className="mb-6">
                <h1 className="font-[family:var(--font-serif)] text-2xl md:text-3xl">Contact Messages</h1>
                <p className="mt-1 text-sm text-[color:var(--nc-text-muted)]">Inbound messages from the Contact page.</p>
            </div>
            <div className="space-y-3">
                {loading ? (
                    <p className="text-sm text-[color:var(--nc-text-muted)]">Loading…</p>
                ) : items.length === 0 ? (
                    <p className="text-sm text-[color:var(--nc-text-muted)]">No messages yet.</p>
                ) : (
                    items.map((m) => (
                        <div key={m.id} className="rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <div>
                                    <p className="font-medium">{m.name}</p>
                                    <a href={`mailto:${m.email}`} className="text-sm text-[color:var(--nc-link)] hover:text-[color:var(--nc-link-hover)]">{m.email}</a>
                                </div>
                                <p className="text-xs text-[color:var(--nc-text-faint)]">{formatDate(m.created_at)}</p>
                            </div>
                            <p className="mt-3 whitespace-pre-line text-sm text-[color:var(--nc-text-muted)]">{m.message}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
