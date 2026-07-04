import { useEffect, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Brands } from "./components/Brands";
import { WhyWard } from "./components/WhyWard";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { IntroOverlay } from "./components/IntroOverlay";
import { useReveal } from "./useReveal";

export default function App() {
  // Skip the intro on subsequent visits within the same session
  const [introActive, setIntroActive] = useState(() => {
    if (typeof window === "undefined") return true;
    return !sessionStorage.getItem("wts_intro_seen");
  });
  // Nav slides in only AFTER intro finishes — keeps the intro→banner transition seamless
  const [navReady, setNavReady] = useState(() => !introActive);

  useReveal();

  useEffect(() => {
    if (!introActive && !navReady) {
      // Tiny delay so the banner has a beat to settle before the nav drops in
      const t = window.setTimeout(() => setNavReady(true), 220);
      return () => window.clearTimeout(t);
    }
  }, [introActive, navReady]);

  const handleNav = (href: string) => {
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <>
      {/* Ambient backdrop */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(1100px 700px at 78% -8%, rgba(61,165,255,0.13), transparent 60%), radial-gradient(900px 600px at 8% 12%, rgba(90,120,160,0.10), transparent 62%), linear-gradient(180deg, #070c14 0%, #080f1a 40%, #070c14 100%)",
        }}
      />
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.5,
          backgroundImage:
            "linear-gradient(rgba(120,150,180,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(120,150,180,0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(circle at 50% 20%, #000 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 20%, #000 0%, transparent 75%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav onNav={handleNav} visible={navReady} />
        <Hero onNav={handleNav} introCovering={introActive} />
        <Services />
        <Brands />
        <WhyWard />
        <Contact />
        <Footer />
      </div>

      {introActive && (
        <IntroOverlay
          onDone={() => {
            try { sessionStorage.setItem("wts_intro_seen", "1"); } catch { /* private mode */ }
            setIntroActive(false);
          }}
        />
      )}
    </>
  );
}
