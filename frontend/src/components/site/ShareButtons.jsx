import { useState } from "react";
import { Twitter, Linkedin, Facebook, Link2, Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const ARTICLE_SHARE_TESTIDS = {
    container: "article-share-buttons",
    twitter: "article-share-twitter",
    linkedin: "article-share-linkedin",
    facebook: "article-share-facebook",
    copy: "article-share-copy",
    native: "article-share-native",
};

export const ShareButtons = ({ title }) => {
    const [copied, setCopied] = useState(false);
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = title || "Read this on NewsCop";

    const enc = encodeURIComponent;
    const tw = `https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(url)}`;
    const li = `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`;
    const fb = `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`;

    const doCopy = async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(url);
            } else {
                // Fallback for older browsers / non-secure contexts
                const ta = document.createElement("textarea");
                ta.value = url;
                ta.setAttribute("readonly", "");
                ta.style.position = "absolute";
                ta.style.left = "-9999px";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
            }
            setCopied(true);
            toast.success("Link copied to clipboard");
            setTimeout(() => setCopied(false), 1800);
        } catch {
            toast.error("Could not copy link");
        }
    };

    const nativeShare = async () => {
        const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
        if (canShare) {
            try {
                await navigator.share({ title: text, text, url });
                return;
            } catch (err) {
                // User dismissed the sheet — do nothing.
                if (err && err.name === "AbortError") return;
                // Any other error: fall through to copy as a safety net.
            }
        }
        // Desktop / unsupported browsers → copy the link as fallback.
        await doCopy();
    };

    const btnClass =
        "inline-flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] text-[color:var(--nc-text-muted)] hover:text-[color:var(--nc-link)] hover:border-[color:var(--nc-border-strong)] transition-colors";

    return (
        <div
            data-testid={ARTICLE_SHARE_TESTIDS.container}
            className="mt-8 flex flex-wrap items-center gap-3 rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] px-4 py-3"
            aria-label="Share this article"
        >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[color:var(--nc-text-faint)] mr-1">
                <Share2 className="h-3.5 w-3.5" /> Share
            </span>

            {/* Primary native share button — opens device share sheet
                (WhatsApp, Telegram, Mail, SMS, etc. on supported devices).
                Falls back to copying the link on browsers without Web Share API. */}
            <Button
                type="button"
                size="sm"
                onClick={nativeShare}
                data-testid={ARTICLE_SHARE_TESTIDS.native}
                aria-label="Share via your device"
                className="h-9 bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)]"
            >
                <Share2 className="h-3.5 w-3.5 mr-1.5" /> Share
            </Button>

            <div className="hidden sm:block h-6 w-px bg-[color:var(--nc-border)]" aria-hidden="true" />

            <a
                href={tw}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X (Twitter)"
                data-testid={ARTICLE_SHARE_TESTIDS.twitter}
                className={btnClass}
            >
                <Twitter className="h-4 w-4" />
            </a>
            <a
                href={li}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                data-testid={ARTICLE_SHARE_TESTIDS.linkedin}
                className={btnClass}
            >
                <Linkedin className="h-4 w-4" />
            </a>
            <a
                href={fb}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                data-testid={ARTICLE_SHARE_TESTIDS.facebook}
                className={btnClass}
            >
                <Facebook className="h-4 w-4" />
            </a>
            <button
                type="button"
                onClick={doCopy}
                aria-label="Copy article link"
                data-testid={ARTICLE_SHARE_TESTIDS.copy}
                className={btnClass}
            >
                {copied ? <Check className="h-4 w-4 text-[color:var(--nc-success)]" /> : <Link2 className="h-4 w-4" />}
            </button>
        </div>
    );
};
