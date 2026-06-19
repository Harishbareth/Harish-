import { useState } from "react";
import { toast } from "sonner";
import { api, Endpoints } from "@/lib/api";
import { Seo } from "@/components/site/Seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CONTACT } from "@/constants/testIds";

export default function ContactPage() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(null);
    const [errors, setErrors] = useState({});

    const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required.";
        if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email.";
        if (form.message.trim().length < 4) e.message = "Message is too short.";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const submit = async (e) => {
        e.preventDefault();
        setSuccess(null);
        if (!validate()) return;
        try {
            setSubmitting(true);
            const { data } = await api.post(Endpoints.contact, form);
            setSuccess(data.message || "Thanks. We'll be in touch.");
            setForm({ name: "", email: "", message: "" });
            toast.success("Message sent");
        } catch (err) {
            const msg = err?.response?.data?.detail || "Could not send right now. Please try again.";
            toast.error(msg);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="nc-container py-10 md:py-14">
            <Seo title="Contact" description="Get in touch with the NewsCop editorial team." />
            <header className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">Contact</p>
                <h1 className="mt-1 font-[family:var(--font-serif)] text-4xl md:text-5xl tracking-[-0.02em]">Get in touch.</h1>
                <p className="mt-3 text-base text-[color:var(--nc-text-muted)]">Story tips, feedback, partnerships — we read every message.</p>
            </header>

            <form onSubmit={submit} className="mt-10 max-w-2xl rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-6 md:p-7">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="contact-name" className="text-sm">Name</Label>
                        <Input
                            id="contact-name"
                            data-testid={CONTACT.nameInput}
                            value={form.name}
                            onChange={update("name")}
                            className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                        />
                        {errors.name && <p className="text-xs text-[color:var(--nc-danger)]">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="contact-email" className="text-sm">Email</Label>
                        <Input
                            id="contact-email"
                            data-testid={CONTACT.emailInput}
                            type="email"
                            value={form.email}
                            onChange={update("email")}
                            className="h-11 bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                        />
                        {errors.email && <p className="text-xs text-[color:var(--nc-danger)]">{errors.email}</p>}
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    <Label htmlFor="contact-message" className="text-sm">Message</Label>
                    <Textarea
                        id="contact-message"
                        data-testid={CONTACT.messageInput}
                        value={form.message}
                        onChange={update("message")}
                        rows={6}
                        className="bg-[color:var(--nc-surface-2)] border-[color:var(--nc-border)]"
                    />
                    {errors.message && <p className="text-xs text-[color:var(--nc-danger)]">{errors.message}</p>}
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                    <p className="text-xs text-[color:var(--nc-text-faint)]">We typically respond within two business days.</p>
                    <Button
                        type="submit"
                        data-testid={CONTACT.submitButton}
                        disabled={submitting}
                        className="h-11 bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)]"
                    >
                        {submitting ? "Sending..." : "Send message"}
                    </Button>
                </div>
                {success && (
                    <p data-testid={CONTACT.successMessage} className="mt-4 text-sm text-[color:var(--nc-success)]">{success}</p>
                )}
            </form>
        </div>
    );
}
