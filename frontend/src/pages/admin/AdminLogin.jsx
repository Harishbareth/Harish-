import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, Endpoints, setAdminToken, getAdminToken } from "@/lib/api";
import { Seo } from "@/components/site/Seo";
import { ADMIN } from "@/constants/testIds";
import { Newspaper } from "lucide-react";

export default function AdminLoginPage() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: "", password: "" });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // If already logged in, ping /me to validate and forward
        const token = getAdminToken();
        if (!token) return;
        api.get(Endpoints.adminMe).then(() => navigate("/admin", { replace: true })).catch(() => setAdminToken(null));
    }, [navigate]);

    const submit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            setSubmitting(true);
            const { data } = await api.post(Endpoints.adminLogin, form);
            setAdminToken(data.access_token);
            toast.success("Welcome back");
            navigate("/admin", { replace: true });
        } catch (err) {
            const msg = err?.response?.data?.detail || "Login failed";
            setError(msg);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[color:var(--nc-bg-subtle)] px-4">
            <Seo title="Admin" />
            <div className="w-full max-w-md rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-7">
                <Link to="/" className="inline-flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)]">
                        <Newspaper className="h-5 w-5" />
                    </span>
                    <span className="font-[family:var(--font-serif)] text-lg font-semibold">NewsCop</span>
                </Link>
                <h1 className="mt-5 font-[family:var(--font-serif)] text-2xl">Admin sign in</h1>
                <p className="mt-1 text-sm text-[color:var(--nc-text-muted)]">Manage articles, newsletter subscribers, and contact messages.</p>
                <form onSubmit={submit} className="mt-6 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="admin-username" className="text-sm">Username</Label>
                        <Input
                            id="admin-username"
                            data-testid={ADMIN.loginUsername}
                            value={form.username}
                            onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                            className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                            autoComplete="username"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-password" className="text-sm">Password</Label>
                        <Input
                            id="admin-password"
                            data-testid={ADMIN.loginPassword}
                            type="password"
                            value={form.password}
                            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                            className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                            autoComplete="current-password"
                        />
                    </div>
                    {error && <p className="text-sm text-[color:var(--nc-danger)]">{error}</p>}
                    <Button
                        type="submit"
                        data-testid={ADMIN.loginSubmit}
                        disabled={submitting}
                        className="w-full h-11 bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)]"
                    >
                        {submitting ? "Signing in..." : "Sign in"}
                    </Button>
                </form>
                <p className="mt-5 text-xs text-[color:var(--nc-text-faint)]">
                    Default credentials are configured via environment. Default for this build: <code className="font-mono">admin</code> / <code className="font-mono">newscop2026</code>.
                </p>
            </div>
        </div>
    );
}
