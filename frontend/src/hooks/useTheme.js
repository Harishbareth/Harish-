import { useEffect, useState, useCallback } from "react";

const KEY = "nc-theme";

export function applyTheme(theme) {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
}

export function getInitialTheme() {
    try {
        const stored = localStorage.getItem(KEY);
        if (stored === "dark" || stored === "light") return stored;
    } catch (e) {
        /* ignore localStorage access errors */
    }
    if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
    }
    return "light";
}

export function useTheme() {
    const [theme, setTheme] = useState(() => getInitialTheme());

    useEffect(() => {
        applyTheme(theme);
        try { localStorage.setItem(KEY, theme); } catch (e) { /* ignore */ }
    }, [theme]);

    const toggle = useCallback(() => {
        setTheme((t) => (t === "dark" ? "light" : "dark"));
    }, []);

    return { theme, toggle, setTheme };
}
