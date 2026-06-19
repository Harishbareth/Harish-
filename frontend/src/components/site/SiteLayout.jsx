import { Outlet } from "react-router-dom";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";

export const SiteLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[color:var(--nc-bg-canvas)] text-[color:var(--nc-text)]">
            <Header />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
            <Toaster richColors position="top-right" />
        </div>
    );
};
