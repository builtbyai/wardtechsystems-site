import { FOOTER_COLS } from "../data";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(120,150,180,0.12)",
        padding: "70px 28px 40px",
        background: "rgba(7,12,20,0.4)",
      }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
            gap: 40,
            marginBottom: 50,
          }}
          className="wts-footer-grid"
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div
                style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "radial-gradient(circle at 32% 28%, #f4f8fb, #aab8c6 38%, #5a6b7d 70%, #2a3744)",
                  boxShadow: "0 0 12px rgba(61,165,255,0.5)",
                }}
              />
              <span
                style={{
                  fontFamily: "'Saira Condensed', sans-serif",
                  fontWeight: 800, fontSize: 20, letterSpacing: 1,
                  background: "linear-gradient(180deg, #f3f7fa 0%, #b7c2cd 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                WARD TECH SYSTEMS
              </span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: "#7a8a9a", maxWidth: 300 }}>
              Engineered, documented, connected. Five divisions and an operator who answers the phone.
            </p>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10, letterSpacing: 2.5,
                color: "#3da5ff", textTransform: "uppercase",
                marginTop: 22,
              }}
            >
              Building Systems · Raising Standards · Creating Freedom
            </p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.head}>
              <h4
                style={{
                  fontFamily: "'Saira Condensed', sans-serif",
                  fontSize: 14, fontWeight: 700,
                  color: "#eef3f7", letterSpacing: 2,
                  textTransform: "uppercase", marginBottom: 16,
                }}
              >
                {col.head}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {col.items.map((it) => (
                  <li key={it}>
                    <a
                      href="#contact"
                      style={{
                        fontSize: 13, color: "#9aa6b2",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#3da5ff")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#9aa6b2")}
                    >
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(120,150,180,0.1)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: "#5a78a0",
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          <span>© {new Date().getFullYear()} Ward Tech Systems</span>
          <a
            href="https://jalenward.com"
            style={{ color: "#7a8a9a", textDecoration: "none" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Part of the Ward Family →
          </a>
          <span>One Operator · Four Engines</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .wts-footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 480px) {
          .wts-footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
