import { Link } from "react-router-dom";
import { Seo } from "@/components/site/Seo";

export default function NotFoundPage() {
    return (
        <div className="nc-container py-20 text-center">
            <Seo title="Page not found" />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">Error 404</p>
            <h1 className="mt-2 font-[family:var(--font-serif)] text-4xl md:text-5xl tracking-[-0.02em]">Page not found</h1>
            <p className="mt-3 text-[color:var(--nc-text-muted)]">The page you’re looking for doesn’t exist or has moved.</p>
            <Link to="/" className="mt-6 inline-block text-sm font-medium text-[color:var(--nc-link)] hover:text-[color:var(--nc-link-hover)]">
                Back to home
            </Link>
        </div>
    );
}
