/**
 * BrandLogo — NewsCop squirrel mark.
 *
 * Shows the brand logo image inside a clean rounded square that works in
 * both light and dark themes. The logo image itself is a black squirrel on a
 * light background, so we keep that background visible (it reads as a small
 * sticker card and stays legible in dark mode too).
 *
 * Props:
 *   - size: square dimension in pixels (default 36)
 *   - className: extra container classes
 */
export const BrandLogo = ({ size = 36, className = "", alt = "NewsCop" }) => {
    const px = `${size}px`;
    return (
        <span
            className={`inline-flex items-center justify-center rounded-[10px] overflow-hidden ring-1 ring-[color:var(--nc-border)] bg-white ${className}`}
            style={{ width: px, height: px }}
            aria-hidden="true"
        >
            <img
                src="/brand/logo.jpeg"
                alt={alt}
                className="h-full w-full object-cover"
                draggable={false}
            />
        </span>
    );
};
