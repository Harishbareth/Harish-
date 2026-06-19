import { Link } from "react-router-dom";
import { Twitter, Linkedin, Github, Rss } from "lucide-react";
import { SITE } from "@/constants/testIds";
import { BrandLogo } from "@/components/site/BrandLogo";

export const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer
            data-testid={SITE.footer}
            className="mt-16 border-t border-[color:var(--nc-border)] bg-[color:var(--nc-bg-subtle)]"
        >
            <div className="nc-container grid gap-10 py-12 md:grid-cols-4">
                <div className="md:col-span-2">
                    <Link to="/" className="inline-flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)]">
                            <Newspaper className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-[family:var(--font-serif)] text-base font-semibold text-[color:var(--nc-text)]">
                            NewsCop
                        </span>
                    </Link>
                    <p className="mt-3 max-w-md text-sm text-[color:var(--nc-text-muted)] leading-relaxed">
                        Modern coverage of trending news & economy, AI industry updates, and the tools, prompts, and tutorials shaping how we work.
                    </p>
                    <div className="mt-5 flex items-center gap-2">
                        <a href="#" aria-label="NewsCop on X" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--nc-border)] text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-link)] transition-colors">
                            <Twitter className="h-4 w-4" />
                        </a>
                        <a href="#" aria-label="NewsCop on LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--nc-border)] text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-link)] transition-colors">
                            <Linkedin className="h-4 w-4" />
                        </a>
                        <a href="#" aria-label="NewsCop on GitHub" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--nc-border)] text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-link)] transition-colors">
                            <Github className="h-4 w-4" />
                        </a>
                        <a href="#" aria-label="NewsCop RSS feed" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--nc-border)] text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-link)] transition-colors">
                            <Rss className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="font-[family:var(--font-sans)] text-xs font-semibold uppercase tracking-wider text-[color:var(--nc-text-faint)]">
                        Sections
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[color:var(--nc-text-muted)]">
                        <li><Link to="/category/trending" className="hover:text-[color:var(--nc-link)] transition-colors">Trending</Link></li>
                        <li><Link to="/category/ai-news" className="hover:text-[color:var(--nc-link)] transition-colors">AI News</Link></li>
                        <li><Link to="/category/ai-tools" className="hover:text-[color:var(--nc-link)] transition-colors">AI Tools</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-[family:var(--font-sans)] text-xs font-semibold uppercase tracking-wider text-[color:var(--nc-text-faint)]">
                        Company
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[color:var(--nc-text-muted)]">
                        <li><Link to="/about" data-testid={SITE.footerLinkAbout} className="hover:text-[color:var(--nc-link)] transition-colors">About</Link></li>
                        <li><Link to="/contact" data-testid={SITE.footerLinkContact} className="hover:text-[color:var(--nc-link)] transition-colors">Contact</Link></li>
                        <li><Link to="/privacy" data-testid={SITE.footerLinkPrivacy} className="hover:text-[color:var(--nc-link)] transition-colors">Privacy Policy</Link></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-[color:var(--nc-border)]">
                <div className="nc-container flex flex-col items-start justify-between gap-2 py-5 text-xs text-[color:var(--nc-text-faint)] md:flex-row md:items-center">
                    <p>© {year} NewsCop. Editorial independence is not optional.</p>
                    <p>Made with care for readers on the move.</p>
                </div>
            </div>
        </footer>
    );
};
