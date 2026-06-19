export const CATEGORY_META = {
    trending: {
        slug: "trending",
        label: "Trending",
        title: "Trending News & Economy",
        description:
            "The pulse of global markets, macroeconomics, and the stories shaping the week ahead.",
    },
    "ai-news": {
        slug: "ai-news",
        label: "AI News",
        title: "AI News & Industry Updates",
        description:
            "Frontier model releases, research, and the business of artificial intelligence.",
    },
    "ai-tools": {
        slug: "ai-tools",
        label: "AI Tools",
        title: "AI Tools, Prompts & Tutorials",
        description:
            "Hands-on guides, prompt libraries, and the tools that earn a seat in your stack.",
    },
};

export const NAV_LINKS = [
    { slug: "trending", label: "Trending" },
    { slug: "ai-news", label: "AI News" },
    { slug: "ai-tools", label: "AI Tools" },
];

export function categoryLabel(slug) {
    return CATEGORY_META[slug]?.label || slug;
}

export function formatDate(iso) {
    if (!iso) return "";
    try {
        const d = new Date(iso);
        return d.toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    } catch (e) {
        return "";
    }
}

export function readingTimeLabel(min) {
    const n = Math.max(1, Math.round(min || 1));
    return `${n} min read`;
}
