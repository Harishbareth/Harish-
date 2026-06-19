import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Moon, Sun, Search, Menu, Globe, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { NAV_LINKS } from "@/lib/content";
import { useTheme } from "@/hooks/useTheme";
import { SITE } from "@/constants/testIds";

export const Header = () => {
    const { theme, toggle } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [query, setQuery] = useState("");
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        // Close mobile menu/search on route change
        setMenuOpen(false);
        setMobileSearchOpen(false);
    }, [location.pathname, location.search]);

    const submitSearch = (e) => {
        e.preventDefault();
        const q = query.trim();
        if (!q) return;
        navigate(`/search?q=${encodeURIComponent(q)}`);
        setQuery("");
    };

    return (
        <header
            className="sticky top-0 z-50 border-b border-[color:var(--nc-border)] bg-[color:var(--nc-bg-canvas)]/95 backdrop-blur supports-[backdrop-filter]:bg-[color:var(--nc-bg-canvas)]/85"
            style={{ boxShadow: "0 1px 0 var(--nc-border)" }}
        >
            <div className="nc-container flex h-16 items-center justify-between gap-3">
                {/* Logo */}
                <Link
                    to="/"
                    data-testid={SITE.headerLogo}
                    className="flex items-center gap-2 shrink-0"
                    aria-label="NewsCop home"
                >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)]">
                        <Newspaper className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-lg font-semibold tracking-tight font-[family:var(--font-serif)] text-[color:var(--nc-text)]">
                        NewsCop
                    </span>
                </Link>

                {/* Desktop search */}
                <form
                    onSubmit={submitSearch}
                    className="hidden md:flex flex-1 max-w-[420px]"
                    role="search"
                >
                    <div className="relative w-full">
                        <Search
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--nc-text-faint)]"
                            aria-hidden="true"
                        />
                        <Input
                            data-testid={SITE.headerSearchInput}
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search articles..."
                            className="pl-9 h-10 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)] text-[color:var(--nc-text)] placeholder:text-[color:var(--nc-text-faint)] focus-visible:ring-2 focus-visible:ring-[color:var(--nc-focus-ring)]"
                            aria-label="Search articles"
                        />
                        <button
                            type="submit"
                            data-testid={SITE.headerSearchSubmit}
                            className="sr-only"
                            aria-label="Submit search"
                        >
                            search
                        </button>
                    </div>
                </form>

                {/* Right-side controls */}
                <div className="flex items-center gap-1">
                    {/* Mobile search button */}
                    <Sheet open={mobileSearchOpen} onOpenChange={setMobileSearchOpen}>
                        <SheetTrigger asChild>
                            <Button
                                data-testid={SITE.headerSearchOpenMobile}
                                variant="ghost"
                                size="icon"
                                className="md:hidden hover:bg-[color:var(--nc-bg-subtle)]"
                                aria-label="Open search"
                            >
                                <Search className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="top" className="bg-[color:var(--nc-bg-canvas)] border-b border-[color:var(--nc-border)]">
                            <SheetHeader>
                                <SheetTitle className="text-left text-[color:var(--nc-text)]">Search NewsCop</SheetTitle>
                            </SheetHeader>
                            <form onSubmit={submitSearch} className="mt-4" role="search">
                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--nc-text-faint)]" aria-hidden="true" />
                                    <Input
                                        autoFocus
                                        type="search"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        placeholder="Search articles..."
                                        className="pl-9 h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                                        aria-label="Search articles"
                                    />
                                </div>
                                <Button type="submit" className="mt-3 w-full h-11 bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)]">
                                    Search
                                </Button>
                            </form>
                        </SheetContent>
                    </Sheet>

                    {/* Language selector (decorative) */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                data-testid={SITE.headerLanguageSelector}
                                variant="ghost"
                                size="icon"
                                className="hover:bg-[color:var(--nc-bg-subtle)]"
                                aria-label="Select language"
                            >
                                <Globe className="h-5 w-5" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="min-w-[160px]">
                            <DropdownMenuLabel>Language</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="font-medium">English (US)</DropdownMenuItem>
                            <DropdownMenuItem disabled>Español — soon</DropdownMenuItem>
                            <DropdownMenuItem disabled>Français — soon</DropdownMenuItem>
                            <DropdownMenuItem disabled>中文 — soon</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Theme toggle */}
                    <Button
                        data-testid={SITE.headerThemeToggle}
                        variant="ghost"
                        size="icon"
                        onClick={toggle}
                        className="hover:bg-[color:var(--nc-bg-subtle)]"
                        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    >
                        {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </Button>

                    {/* Mobile menu */}
                    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                        <SheetTrigger asChild>
                            <Button
                                data-testid={SITE.mobileMenuOpen}
                                variant="ghost"
                                size="icon"
                                className="md:hidden hover:bg-[color:var(--nc-bg-subtle)]"
                                aria-label="Open menu"
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="bg-[color:var(--nc-bg-canvas)] border-l border-[color:var(--nc-border)]">
                            <SheetHeader>
                                <SheetTitle className="text-left text-[color:var(--nc-text)]">Menu</SheetTitle>
                            </SheetHeader>
                            <nav className="mt-4 flex flex-col gap-1">
                                {NAV_LINKS.map((l) => (
                                    <NavLink
                                        key={l.slug}
                                        to={`/category/${l.slug}`}
                                        data-testid={`${SITE.navLinkPrefix}-${l.slug}-mobile`}
                                        className={({ isActive }) =>
                                            `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                                                isActive
                                                    ? "bg-[color:var(--nc-surface-2)] text-[color:var(--nc-link)]"
                                                    : "text-[color:var(--nc-text)] hover:bg-[color:var(--nc-bg-subtle)]"
                                            }`
                                        }
                                    >
                                        {l.label}
                                    </NavLink>
                                ))}
                                <div className="my-3 h-px bg-[color:var(--nc-border)]" />
                                <Link to="/about" className="rounded-md px-3 py-2 text-sm text-[color:var(--nc-text)] hover:bg-[color:var(--nc-bg-subtle)]">About</Link>
                                <Link to="/contact" className="rounded-md px-3 py-2 text-sm text-[color:var(--nc-text)] hover:bg-[color:var(--nc-bg-subtle)]">Contact</Link>
                                <Link to="/privacy" className="rounded-md px-3 py-2 text-sm text-[color:var(--nc-text)] hover:bg-[color:var(--nc-bg-subtle)]">Privacy Policy</Link>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>

            {/* Secondary nav */}
            <nav
                data-testid={SITE.primaryNav}
                className="hidden md:block border-t border-[color:var(--nc-border)] bg-[color:var(--nc-bg-canvas)]"
                aria-label="Primary"
            >
                <div className="nc-container flex h-11 items-center gap-6">
                    {NAV_LINKS.map((l) => (
                        <NavLink
                            key={l.slug}
                            to={`/category/${l.slug}`}
                            data-testid={`${SITE.navLinkPrefix}-${l.slug}`}
                            className={({ isActive }) =>
                                `text-sm tracking-tight transition-colors ${
                                    isActive
                                        ? "text-[color:var(--nc-link)] font-semibold underline underline-offset-8 decoration-[color:var(--nc-link)]"
                                        : "text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-link)] font-medium"
                                }`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    );
};
