import { VALUES } from "../data";

export function WhyWard() {
  return (
    <section
      id="about"
      style={{ padding: "120px 28px", maxWidth: 1240, margin: "0 auto" }}
    >
      <div data-reveal style={{ marginBottom: 64, maxWidth: 740 }}>
        <p style={eyebrow}>Why Ward</p>
        <h2 style={sectionTitle}>
          Built on four<br />non-negotiables.
        </h2>
        <p style={lead}>
          Anyone can install a switch or run a cable. What separates Ward Tech Systems is
          the discipline of how we plan, document, and stand behind the work — every job,
          every division.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 18,
        }}
      >
        {VALUES.map((v) => (
          <div
            key={v.title}
            data-reveal
            style={{
              padding: "28px 24px",
              borderRadius: 12,
              border: "1px solid rgba(120,150,180,0.18)",
              background: "linear-gradient(180deg, rgba(20,30,46,0.45), rgba(12,18,28,0.45))",
              transition: "border-color 0.3s, transform 0.3s",
            }}
          >
            <div
              style={{
                fontSize: 28,
                color: "#3da5ff",
                marginBottom: 14,
                textShadow: "0 0 16px rgba(61,165,255,0.45)",
              }}
            >
              {v.mark}
            </div>
            <h3
              style={{
                fontFamily: "'Saira Condensed', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#eef3f7",
                marginBottom: 10,
                textTransform: "uppercase",
                letterSpacing: 0.6,
              }}
            >
              {v.title}
            </h3>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "#9aa6b2" }}>
              {v.desc}
            </p>
          </div>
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
const sectionTitle: React.CSSProperties = {
  fontFamily: "'Saira Condensed', sans-serif",
  fontWeight: 700, fontSize: "clamp(34px, 4.5vw, 54px)",
  lineHeight: 1.0, color: "#eef3f7", letterSpacing: -0.5,
  textTransform: "uppercase", marginBottom: 22,
};
const lead: React.CSSProperties = {
  fontSize: 16, lineHeight: 1.6, color: "#aab8c6", maxWidth: 620,
};
