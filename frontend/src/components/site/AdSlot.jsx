import { useEffect } from "react";

const ADSENSE_CLIENT = process.env.REACT_APP_ADSENSE_CLIENT || "";

/**
 * AdSlot — lightweight Google AdSense placeholder.
 *
 * - In production, set REACT_APP_ADSENSE_CLIENT to your AdSense publisher ID
 *   (e.g. ca-pub-XXXXXXXXXXXXXXXX) and pass a real `slot` ID per placement.
 *   AdSense will render real ads via the global `adsbygoogle` array.
 * - Without a client ID, a visible "Advertisement" placeholder is rendered
 *   so editors can see where ads will appear without breaking the layout.
 */
export const AdSlot = ({ slot = "", format = "auto", className = "", label = "Advertisement", height = 120 }) => {
    useEffect(() => {
        if (!ADSENSE_CLIENT || !slot) return;
        try {
            // eslint-disable-next-line no-unused-expressions
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) {
            // ignore - script may not be loaded yet in dev
        }
    }, [slot]);

    if (ADSENSE_CLIENT && slot) {
        return (
            <div className={`ad-slot ${className}`} data-testid={`ad-slot-${slot}`}>
                <ins
                    className="adsbygoogle"
                    style={{ display: "block" }}
                    data-ad-client={ADSENSE_CLIENT}
                    data-ad-slot={slot}
                    data-ad-format={format}
                    data-full-width-responsive="true"
                />
            </div>
        );
    }

    // Visible placeholder when AdSense isn't configured
    return (
        <div
            data-testid={`ad-slot-${slot || "placeholder"}`}
            className={`flex items-center justify-center rounded-[var(--radius-md)] border border-dashed border-[color:var(--nc-border)] bg-[color:var(--nc-bg-subtle)] text-[11px] font-medium uppercase tracking-[0.14em] text-[color:var(--nc-text-faint)] ${className}`}
            style={{ minHeight: height }}
            aria-hidden="true"
        >
            {label}
        </div>
    );
};
