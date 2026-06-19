import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, Endpoints } from "@/lib/api";
import { NEWSLETTER } from "@/constants/testIds";

export const NewsletterSection = () => {
    const [email, setEmail] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);

    const onSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        try {
            setSubmitting(true);
            const { data } = await api.post(Endpoints.newsletter, { email });
            setSuccess(data.message || "Subscribed.");
            setEmail("");
            toast.success(data.message || "Subscribed");
        } catch (err) {
            const msg = err?.response?.data?.detail || "Could not subscribe. Please try again.";
            setError(msg);
            toast.error(msg);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section
            aria-labelledby="newsletter-heading"
            className="rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] p-6 md:p-8"
        >
            <div className="grid items-center gap-6 md:grid-cols-2">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--nc-text-faint)]">Newsletter</p>
                    <h2 id="newsletter-heading" className="mt-2 font-[family:var(--font-serif)] text-2xl md:text-3xl tracking-[-0.01em] text-[color:var(--nc-text)]">
                        The week, distilled.
                    </h2>
                    <p className="mt-2 max-w-md text-sm text-[color:var(--nc-text-muted)]">
                        One short email each Sunday: the biggest moves in markets, AI, and the tools that matter. No noise.
                    </p>
                </div>
                <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
                    <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-label="Email address"
                        data-testid={NEWSLETTER.emailInput}
                        className="h-11 bg-[color:var(--nc-surface)] border-[color:var(--nc-border)]"
                        disabled={submitting}
                    />
                    <Button
                        type="submit"
                        data-testid={NEWSLETTER.submitButton}
                        disabled={submitting}
                        className="h-11 bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)] focus-visible:ring-2 focus-visible:ring-[color:var(--nc-focus-ring)]"
                    >
                        {submitting ? "Subscribing..." : "Subscribe"}
                    </Button>
                </form>
            </div>
            {success && (
                <p data-testid={NEWSLETTER.successMessage} className="mt-3 text-sm text-[color:var(--nc-success)]">{success}</p>
            )}
            {error && (
                <p data-testid={NEWSLETTER.errorMessage} className="mt-3 text-sm text-[color:var(--nc-danger)]">{error}</p>
            )}
        </section>
    );
};
