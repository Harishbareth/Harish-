import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "@/App.css";
import { SiteLayout } from "@/components/site/SiteLayout";
import HomePage from "@/pages/Home";
import CategoryPage from "@/pages/Category";
import ArticlePage from "@/pages/Article";
import SearchPage from "@/pages/Search";
import AboutPage from "@/pages/About";
import ContactPage from "@/pages/Contact";
import PrivacyPage from "@/pages/Privacy";
import NotFoundPage from "@/pages/NotFound";
import AdminLoginPage from "@/pages/admin/AdminLogin";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminArticles from "@/pages/admin/AdminArticles";
import AdminNewsletter from "@/pages/admin/AdminNewsletter";
import AdminContacts from "@/pages/admin/AdminContacts";
import AdminAnalytics from "@/pages/admin/AdminAnalytics";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Admin routes (no site chrome) */}
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminArticles />} />
                    <Route path="analytics" element={<AdminAnalytics />} />
                    <Route path="newsletter" element={<AdminNewsletter />} />
                    <Route path="contacts" element={<AdminContacts />} />
                </Route>

                {/* Public site */}
                <Route element={<SiteLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/category/:slug" element={<CategoryPage />} />
                    <Route path="/article/:slug" element={<ArticlePage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
