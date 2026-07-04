import { STATS } from "../data";
import { Globe } from "./Globe";
import { HeroBanner } from "./HeroBanner";

export function Hero({ onNav, introCovering = false }: { onNav: (href: string) => void; introCovering?: boolean }) {
  return (
    <header
      id="top"
      style={{
        position: "relative",
        padding: "0 0 80px",
      }}
    >
      <HeroBanner />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 60,
          alignItems: "center",
          maxWidth: 1240,
          margin: "0 auto",
          padding: "40px 28px 0",
          opacity: introCovering ? 0 : 1,
          transform: introCovering ? "translateY(16px)" : "translateY(0)",
          transition: "opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s",
        }}
        className="wts-hero-grid"
      >
        <div data-reveal>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#5a78a0",
              marginBottom: 22,
            }}
          >
            Ward · Tech · Systems
          </p>
          <h1
            style={{
              fontFamily: "'Saira Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(40px, 6vw, 78px)",
              lineHeight: 0.98,
              letterSpacing: -1,
              color: "#eef3f7",
              marginBottom: 26,
              textTransform: "uppercase",
            }}
          >
            Engineered
            <br />
            <span
              style={{
                background: "linear-gradient(180deg, #3da5ff 0%, #b7d8ff 60%, #4a78b0 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }}
            >
              Connected
            </span>
            <br />
            <span style={{ color: "#aab8c6" }}>Built to last.</span>
          </h1>

          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              color: "#aab8c6",
              maxWidth: 540,
              marginBottom: 36,
            }}
          >
            IT infrastructure, security systems, and integration — designed,
            installed, and maintained by a team that documents the work and
            stands behind it.
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
            <a
              href="#services"
              onClick={(e) => { e.preventDefault(); onNav("#services"); }}
              className="wts-btn-primary"
              style={{ textDecoration: "none", display: "inline-block" }}
            >
              See Our Services
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); onNav("#contact"); }}
              className="wts-btn-ghost"
              style={{ textDecoration: "none" }}
            >
              Start a Conversation
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 22,
              maxWidth: 480,
            }}
          >
            {STATS.map((s) => (
              <div key={s.label} data-reveal>
                <div
                  style={{
                    fontFamily: "'Saira Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: 36,
                    color: "#eef3f7",
                    letterSpacing: -0.5,
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#6b7a89",
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                    marginTop: 2,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: "-40px",
              background:
                "radial-gradient(circle at 50% 50%, rgba(61,165,255,0.18), transparent 65%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }}
          />
          <Globe />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .wts-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 50px !important;
          }
        }
      `}</style>
    </header>
  );
}
