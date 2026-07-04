// Hero banner = reference image as backdrop + live clickable hotspots over each panel.
// Hotspots have always-visible corner arrows + hover glow + CTA pill so they
// read as interactive at rest, not just on hover.

const HOTSPOTS = [
  {
    id: "jwm",
    href: "https://app.jalenward.com",
    label: "Visit Jay Ward Muscle",
    short: "Train with us",
    style: { left: "2.5%", top: "30.5%", width: "27.5%", height: "53%" },
  },
  {
    id: "wts",
    href: undefined,
    label: "Ward Tech Systems",
    short: "You are here",
    style: { left: "34%", top: "28%", width: "32%", height: "57%" },
  },
  {
    id: "bbw",
    href: "https://builtbyward.com",
    label: "Visit Built By Ward",
    short: "Get a roof quote",
    style: { left: "70%", top: "30.5%", width: "27.5%", height: "53%" },
  },
];

export function HeroBanner() {
  return (
    <div className="wts-banner" data-reveal>
      {/* Reference backdrop — the AI-rendered WARD TECH SYSTEMS 3-panel composition */}
      <img
        src="/assets/hero-banner.png"
        alt=""
        className="wts-banner-img"
        aria-hidden
        decoding="sync"
        // @ts-expect-error react types lag behind the platform; valid HTML attr
        fetchpriority="high"
      />

      {/* Soft bottom-blend gradient so the banner melts into the page bg */}
      <div className="wts-banner-bottom-fade" aria-hidden />

      {/* Live, interactive panel hotspots */}
      <div className="wts-banner-hotspots">
        {HOTSPOTS.map((h) => {
          const isLink = !!h.href;
          const Tag: any = isLink ? "a" : "div";
          const linkProps = isLink
            ? { href: h.href, target: "_blank", rel: "noopener noreferrer", "aria-label": h.label }
            : { "aria-label": h.label };
          return (
            <Tag
              key={h.id}
              className={`wts-banner-hot wts-banner-hot-${h.id}${isLink ? " is-link" : ""}`}
              style={h.style}
              {...linkProps}
            >
              {/* Always-visible subtle outline + corner arrow when clickable */}
              {isLink && (
                <>
                  <span className="wts-banner-hot-corner" aria-hidden>
                    <svg viewBox="0 0 24 24" width="14" height="14">
                      <path
                        d="M7 17 L17 7 M11 7 L17 7 L17 13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  </span>
                  <span className="wts-banner-hot-pulse" aria-hidden />
                </>
              )}
              <span className="wts-banner-hot-glow" aria-hidden />
              <span className={`wts-banner-hot-cta${isLink ? "" : " is-static"}`}>
                {h.short} {isLink && <span aria-hidden>→</span>}
              </span>
            </Tag>
          );
        })}
      </div>

      {/* SR-only heading for screen readers + SEO */}
      <h1 className="wts-banner-sr-only">Ward Tech Systems — IT infrastructure, security, and integration</h1>
    </div>
  );
}
