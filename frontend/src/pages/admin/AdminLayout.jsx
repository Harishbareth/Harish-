import { useEffect, useState } from "react";
import { Navigate, NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { api, Endpoints, setAdminToken, getAdminToken } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";
import { Newspaper, LogOut, FileText, Users, Mail, Home as HomeIcon, BarChart3 } from "lucide-react";
import { Seo } from "@/components/site/Seo";
import { Toaster } from "@/components/ui/sonner";

export default function AdminLayout() {
    const navigate = useNavigate();
    const [authorized, setAuthorized] = useState(null); // null = loading, true | false

    useEffect(() => {
        const token = getAdminToken();
        if (!token) { setAuthorized(false); return; }
        api.get(Endpoints.adminMe)
            .then(() => setAuthorized(true))
            .catch(() => { setAdminToken(null); setAuthorized(false); });
    }, []);

    const logout = () => {
        setAdminToken(null);
        navigate("/admin/login", { replace: true });
    };

    if (authorized === null) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[color:var(--nc-bg-canvas)] text-sm text-[color:var(--nc-text-muted)]">
                Checking access…
            </div>
        );
    }
    if (!authorized) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="min-h-screen flex bg-[color:var(--nc-bg-subtle)] text-[color:var(--nc-text)]">
            <Seo title="Admin" />
            <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-4">
                <Link to="/admin" className="flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)]">
                        <Newspaper className="h-5 w-5" />
                    </span>
                    <span className="font-[family:var(--font-serif)] text-lg font-semibold">NewsCop</span>
                </Link>
                <p className="mt-1 text-xs uppercase tracking-wider text-[color:var(--nc-text-faint)]">Admin Console</p>
                <nav className="mt-6 space-y-1 text-sm">
                    <AdminLink to="/admin" end icon={<FileText className="h-4 w-4" />} label="Articles" />
                    <AdminLink to="/admin/analytics" icon={<BarChart3 className="h-4 w-4" />} label="Analytics" />
                    <AdminLink to="/admin/newsletter" icon={<Users className="h-4 w-4" />} label="Newsletter" />
                    <AdminLink to="/admin/contacts" icon={<Mail className="h-4 w-4" />} label="Contacts" />
                </nav>
                <div className="mt-auto space-y-2">
                    <Link to="/" className="inline-flex items-center gap-2 text-sm text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-link)]">
                        <HomeIcon className="h-4 w-4" /> View site
                    </Link>
                    <Button
                        data-testid={ADMIN.logout}
                        variant="secondary"
                        onClick={logout}
                        className="w-full bg-[color:var(--nc-surface-2)] text-[color:var(--nc-text)] border border-[color:var(--nc-border)] hover:bg-[color:var(--nc-bg-subtle)]"
                    >
                        <LogOut className="mr-2 h-4 w-4" /> Sign out
                    </Button>
                </div>
            </aside>

            <div className="flex-1 min-w-0">
                {/* Mobile top bar */}
                <div className="md:hidden flex items-center justify-between border-b border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] px-4 py-3">
                    <Link to="/admin" className="flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)]">
                            <Newspaper className="h-4 w-4" />
                        </span>
                        <span className="font-[family:var(--font-serif)] font-semibold">NewsCop Admin</span>
                    </Link>
                    <Button data-testid={ADMIN.logout} variant="ghost" size="sm" onClick={logout}>
                        <LogOut className="h-4 w-4 mr-1" /> Sign out
                    </Button>
                </div>
                <div className="md:hidden border-b border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] px-2">
                    <nav className="flex gap-1 text-sm overflow-x-auto py-2">
                        <AdminLink to="/admin" end icon={<FileText className="h-4 w-4" />} label="Articles" inline />
                        <AdminLink to="/admin/analytics" icon={<BarChart3 className="h-4 w-4" />} label="Analytics" inline />
                        <AdminLink to="/admin/newsletter" icon={<Users className="h-4 w-4" />} label="Newsletter" inline />
                        <AdminLink to="/admin/contacts" icon={<Mail className="h-4 w-4" />} label="Contacts" inline />
                    </nav>
                </div>
                <div className="p-4 md:p-8">
                    <Outlet />
                </div>
            </div>
            <Toaster richColors position="top-right" />
        </div>
    );
}

const AdminLink = ({ to, label, icon, end, inline }) => (
    <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
            `${inline ? "shrink-0 " : ""}flex items-center gap-2 rounded-md px-3 py-2 transition-colors ${
                isActive
                    ? "bg-[color:var(--nc-surface-2)] text-[color:var(--nc-link)] font-medium"
                    : "text-[color:var(--nc-text-muted)] hover:bg-[color:var(--nc-bg-subtle)] hover:text-[color:var(--nc-text)]"
            }`
        }
    >
        {icon}
        <span>{label}</span>
    </NavLink>
);
