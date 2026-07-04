import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data";

export function Nav({ onNav, visible = true }: { onNav: (href: string) => void; visible?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        transform: visible ? "translateY(0)" : "translateY(-110%)",
        opacity: visible ? 1 : 0,
        transition: "transform 0.7s cubic-bezier(.2,.7,.2,1), opacity 0.5s ease, background 0.3s, border-color 0.3s, backdrop-filter 0.3s",
        borderBottom: `1px solid ${scrolled ? "rgba(120,150,180,0.16)" : "transparent"}`,
        background: scrolled ? "rgba(7,12,20,0.82)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "0 28px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); onNav("#top"); }}
          style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}
        >
          <div
            style={{
              width: 30, height: 30, borderRadius: "50%",
              background: "radial-gradient(circle at 32% 28%, #f4f8fb, #aab8c6 38%, #5a6b7d 70%, #2a3744)",
              boxShadow: "0 0 14px rgba(61,165,255,0.5), inset 0 1px 2px rgba(255,255,255,0.6)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute", inset: 3, borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.25)",
              }}
            />
          </div>
          <span
            style={{
              fontFamily: "'Saira Condensed', sans-serif",
              fontWeight: 800, fontSize: 22, letterSpacing: 1,
              background: "linear-gradient(180deg, #f3f7fa 0%, #b7c2cd 52%, #e2e9ef 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            }}
          >
            WARD
          </span>
          <span
            style={{
              fontFamily: "'Saira Condensed', sans-serif",
              fontWeight: 500, fontSize: 12, letterSpacing: 4,
              color: "#6b7a89",
              alignSelf: "center",
              marginLeft: -4,
            }}
          >
            TECH&nbsp;SYSTEMS
          </span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => { e.preventDefault(); onNav(l.href); }}
              className="wts-navlink"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); onNav("#contact"); }}
            className="wts-btn-primary"
            style={{
              marginLeft: 12,
              padding: "9px 22px",
              fontSize: 12,
              display: "inline-block",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            Start a Project
          </a>
        </div>
      </div>
    </nav>
  );
}
