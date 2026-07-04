import { BRANDS } from "../data";

export function Brands() {
  return (
    <section
      id="brands"
      style={{ padding: "120px 28px", maxWidth: 1240, margin: "0 auto", position: "relative" }}
    >
      <div data-reveal style={{ marginBottom: 56, maxWidth: 740 }}>
        <p style={eyebrow}>One Operator. Multiple Engines.</p>
        <h2 style={sectionTitle}>Sister brands<br />in the Ward family.</h2>
        <p style={lead}>
          The same engineering mindset, applied to other domains — fitness, roofing,
          and capital. Each brand operates independently with its own audience and product,
          built on a shared standard of documentation and follow-through.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))",
          gap: 22,
        }}
      >
        {BRANDS.map((b) => (
          <a
            key={b.name}
            href={b.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            style={{
              position: "relative",
              display: "block",
              borderRadius: 14,
              overflow: "hidden",
              border: "1px solid rgba(120,150,180,0.18)",
              minHeight: 460,
              textDecoration: "none",
              transition: "transform 0.3s, border-color 0.3s",
            }}
          >
            <img
              src={b.image}
              alt={b.name}
              className="wts-brandimg"
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%", objectFit: "cover",
                objectPosition: b.pos,
                filter: "saturate(0.9) brightness(0.78)",
                transition: "transform 0.6s cubic-bezier(.2,.7,.2,1)",
              }}
            />
            <div
              style={{
                position: "absolute", inset: 0,
                background:
                  "linear-gradient(180deg, rgba(7,12,20,0.25) 0%, rgba(7,12,20,0.85) 70%, rgba(7,12,20,0.95) 100%)",
              }}
            />
            <div style={{ position: "relative", padding: "28px 26px", height: "100%", display: "flex", flexDirection: "column" }}>
              <p style={{ ...eyebrowMono, color: b.accent }}>{b.kicker}</p>
              <h3
                style={{
                  fontFamily: "'Saira Condensed', sans-serif",
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#fff",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  marginTop: 6,
                  background: `linear-gradient(180deg, ${b.accent} 0%, #ffffff 50%, ${b.accent} 100%)`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {b.name.toUpperCase()}
              </h3>
              <div style={{ marginTop: "auto" }}>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: "#cdd8e2", marginBottom: 16, maxWidth: 360 }}>
                  {b.desc}
                </p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
                  {b.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "4px 10px",
                        fontSize: 11,
                        color: "#cdd8e2",
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(200,215,230,0.18)",
                        borderRadius: 100,
                        letterSpacing: 0.3,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: "'Saira Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    color: "#fff",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    paddingBottom: 4,
                    borderBottom: `1px solid ${b.accent}`,
                  }}
                >
                  {b.cta} →
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

const eyebrow: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 11, letterSpacing: 3, textTransform: "uppercase",
  color: "#3da5ff", marginBottom: 16,
};
const eyebrowMono: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase",
};
const sectionTitle: React.CSSProperties = {
  fontFamily: "'Saira Condensed', sans-serif",
  fontWeight: 700, fontSize: "clamp(34px, 4.5vw, 54px)",
  lineHeight: 1.0, color: "#eef3f7", letterSpacing: -0.5,
  textTransform: "uppercase", marginBottom: 22,
};
const lead: React.CSSProperties = {
  fontSize: 16, lineHeight: 1.6, color: "#aab8c6", maxWidth: 620,
};
