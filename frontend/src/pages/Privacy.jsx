import { Seo } from "@/components/site/Seo";

export default function PrivacyPage() {
    return (
        <div className="nc-container py-10 md:py-14">
            <Seo title="Privacy Policy" description="How NewsCop collects, uses, and protects your data." />
            <article className="mx-auto max-w-[760px]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">Legal</p>
                <h1 className="mt-1 font-[family:var(--font-serif)] text-4xl md:text-5xl tracking-[-0.02em]">Privacy Policy</h1>
                <p className="mt-4 text-sm text-[color:var(--nc-text-faint)]">Effective: January 1, 2026</p>

                <div className="nc-prose mt-8 space-y-6 text-[color:var(--nc-text)] leading-7 md:leading-8">
                    <section>
                        <h2 className="font-[family:var(--font-serif)] text-2xl">1. Overview</h2>
                        <p className="mt-2 text-[color:var(--nc-text-muted)]">
                            NewsCop (“we”, “us”) operates this website. This policy explains what data we collect, why we collect it, and how we protect it. We collect only what we need to operate the site and to deliver the editorial product.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-[family:var(--font-serif)] text-2xl">2. Information we collect</h2>
                        <ul className="mt-2 space-y-2 text-[color:var(--nc-text-muted)] list-disc pl-5">
                            <li><span className="text-[color:var(--nc-text)] font-medium">Newsletter sign-ups:</span> only the email address you submit.</li>
                            <li><span className="text-[color:var(--nc-text)] font-medium">Contact form:</span> your name, email, and the contents of your message.</li>
                            <li><span className="text-[color:var(--nc-text)] font-medium">Usage data:</span> anonymized analytics about how visitors use the site.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="font-[family:var(--font-serif)] text-2xl">3. How we use information</h2>
                        <p className="mt-2 text-[color:var(--nc-text-muted)]">
                            We use the data above to send the newsletter you signed up for, respond to messages you send us, and improve the site. We do not sell personal data.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-[family:var(--font-serif)] text-2xl">4. Cookies</h2>
                        <p className="mt-2 text-[color:var(--nc-text-muted)]">
                            We use essential cookies to keep the site working and a small set of analytics cookies to understand aggregate usage. You can disable cookies in your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-[family:var(--font-serif)] text-2xl">5. Your rights</h2>
                        <p className="mt-2 text-[color:var(--nc-text-muted)]">
                            You can request access, correction, or deletion of your personal data by contacting us via the Contact page. We respond to verified requests within 30 days.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-[family:var(--font-serif)] text-2xl">6. Updates to this policy</h2>
                        <p className="mt-2 text-[color:var(--nc-text-muted)]">
                            We may update this policy from time to time. Material changes will be announced on the homepage. The “Effective” date above reflects the latest revision.
                        </p>
                    </section>
                </div>
            </article>
        </div>
    );
}
