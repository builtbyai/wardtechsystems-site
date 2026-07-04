import { SERVICES } from "../data";

export function Services() {
  return (
    <section
      id="services"
      style={{ padding: "120px 28px", maxWidth: 1240, margin: "0 auto", position: "relative" }}
    >
      <div data-reveal style={{ marginBottom: 64, maxWidth: 740 }}>
        <p style={eyebrow}>What We Do</p>
        <h2 style={sectionTitle}>
          Three divisions.<br />One promise.
        </h2>
        <p style={lead}>
          IT, security, and integration — three specialties under one roof so the
          systems we build actually work together, not against each other.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 22,
        }}
      >
        {SERVICES.map((svc) => (
          <article
            key={svc.title}
            data-reveal
            style={{
              position: "relative",
              borderRadius: 14,
              overflow: "hidden",
              border: "1px solid rgba(120,150,180,0.18)",
              background:
                "linear-gradient(180deg, rgba(20,30,46,0.55), rgba(12,18,28,0.55))",
              transition: "transform 0.3s, border-color 0.3s",
            }}
          >
            <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden" }}>
              <img
                src={svc.image}
                alt={svc.title}
                style={{
                  width: "100%", height: "100%", objectFit: "cover",
                  filter: "saturate(0.85) brightness(0.85)",
                }}
              />
              <div
                style={{
                  position: "absolute", inset: 0,
                  background:
                    "linear-gradient(180deg, transparent 30%, rgba(7,12,20,0.85) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 14, right: 14,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  color: "#3da5ff",
                  letterSpacing: 2,
                  padding: "4px 10px",
                  background: "rgba(7,12,20,0.7)",
                  border: "1px solid rgba(61,165,255,0.35)",
                  borderRadius: 4,
                }}
              >
                {svc.mono}
              </div>
            </div>
            <div style={{ padding: "26px 24px 28px" }}>
              <p style={{ ...eyebrowSmall, color: "#3da5ff" }}>{svc.tag}</p>
              <h3
                style={{
                  fontFamily: "'Saira Condensed', sans-serif",
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#eef3f7",
                  letterSpacing: 0.5,
                  marginTop: 6,
                  marginBottom: 10,
                  textTransform: "uppercase",
                }}
              >
                {svc.title}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: "#aab8c6", marginBottom: 18 }}>
                {svc.desc}
              </p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {svc.points.map((p) => (
                  <li
                    key={p}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      fontSize: 13, color: "#9aa6b2",
                    }}
                  >
                    <span style={{ color: "#3da5ff", fontFamily: "monospace" }}>›</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const eyebrow: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 11,
  letterSpacing: 3,
  textTransform: "uppercase",
  color: "#3da5ff",
  marginBottom: 16,
};
const eyebrowSmall: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 10,
  letterSpacing: 2,
  textTransform: "uppercase",
};
const sectionTitle: React.CSSProperties = {
  fontFamily: "'Saira Condensed', sans-serif",
  fontWeight: 700,
  fontSize: "clamp(34px, 4.5vw, 54px)",
  lineHeight: 1.0,
  color: "#eef3f7",
  letterSpacing: -0.5,
  textTransform: "uppercase",
  marginBottom: 22,
};
const lead: React.CSSProperties = {
  fontSize: 16,
  lineHeight: 1.6,
  color: "#aab8c6",
  maxWidth: 620,
};
