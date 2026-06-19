import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

export const api = axios.create({
    baseURL: API_BASE,
    timeout: 20000,
});

const TOKEN_KEY = "nc-admin-token";

export function setAdminToken(token) {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_KEY);
    }
}

export function getAdminToken() {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch (e) {
        return null;
    }
}

api.interceptors.request.use((config) => {
    const token = getAdminToken();
    if (token && config.url && config.url.startsWith("/admin")) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const Endpoints = {
    featured: "/featured",
    articles: "/articles",
    article: (slug) => `/articles/${slug}`,
    related: (slug) => `/articles/${slug}/related`,
    search: "/search",
    newsletter: "/newsletter/subscribe",
    contact: "/contact",
    adminLogin: "/admin/login",
    adminMe: "/admin/me",
    adminArticles: "/admin/articles",
    adminArticle: (id) => `/admin/articles/${id}`,
    adminNewsletter: "/admin/newsletter",
    adminContacts: "/admin/contacts",
    adminUpload: "/admin/upload",
    adminAnalytics: "/admin/analytics",
};
