import { Seo } from "@/components/site/Seo";
import { Newspaper, Sparkles, Zap } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="nc-container py-10 md:py-14">
            <Seo title="About" description="About NewsCop — modern, editorial coverage of news, AI, and the tools shaping how we work." />
            <header className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)]">About</p>
                <h1 className="mt-1 font-[family:var(--font-serif)] text-4xl md:text-5xl tracking-[-0.02em]">A modern brief on news, AI, and the tools shaping how we work.</h1>
                <p className="mt-5 text-base md:text-lg text-[color:var(--nc-text-muted)] leading-relaxed">
                    NewsCop is a focused publication for readers who want signal, not noise. We cover trending stories and the economy, the AI industry, and the practical tools, prompts, and tutorials that turn the latest research into real work.
                </p>
            </header>

            <section className="mt-12 grid gap-5 md:grid-cols-3">
                <Pillar
                    icon={<Newspaper className="h-5 w-5" />}
                    title="Trending News &amp; Economy"
                    body="Markets, macro, and the stories shaping the week ahead — written for a busy reader, not for clicks."
                />
                <Pillar
                    icon={<Sparkles className="h-5 w-5" />}
                    title="AI News &amp; Industry Updates"
                    body="Frontier model releases, research worth knowing, and the business of artificial intelligence."
                />
                <Pillar
                    icon={<Zap className="h-5 w-5" />}
                    title="AI Tools &amp; Tutorials"
                    body="Hands-on guides, prompt libraries, and the tools that actually earn a seat in your stack."
                />
            </section>

            <section className="mt-14 max-w-3xl">
                <h2 className="font-[family:var(--font-serif)] text-2xl">Our editorial principles</h2>
                <ul className="mt-4 space-y-3 text-[color:var(--nc-text-muted)] leading-relaxed">
                    <li><span className="font-medium text-[color:var(--nc-text)]">Signal over volume.</span> If a story isn’t worth a reader’s time, we don’t publish it.</li>
                    <li><span className="font-medium text-[color:var(--nc-text)]">Show the work.</span> We link sources, name authors, and explain trade-offs.</li>
                    <li><span className="font-medium text-[color:var(--nc-text)]">Useful by default.</span> Every article tries to leave the reader with something they can actually do.</li>
                    <li><span className="font-medium text-[color:var(--nc-text)]">Independent.</span> Our editorial judgments are not for sale.</li>
                </ul>
            </section>
        </div>
    );
}

const Pillar = ({ icon, title, body }) => (
    <div className="rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[color:var(--nc-surface-2)] text-[color:var(--nc-link)] border border-[color:var(--nc-border)]">
            {icon}
        </span>
        <h3 className="mt-3 font-[family:var(--font-serif)] text-lg tracking-[-0.01em]" dangerouslySetInnerHTML={{ __html: title }} />
        <p className="mt-2 text-sm text-[color:var(--nc-text-muted)]">{body}</p>
    </div>
);
