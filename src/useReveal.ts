import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const check = () => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.dataset.shown === "1") return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92) el.dataset.shown = "1";
      });
    };
    // staggered transition delays so cards cascade in
    requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
        const delay = (i % 5) * 0.06;
        el.style.transitionDelay = `${delay}s, ${delay}s`;
      });
      check();
    });
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    // Safety: ensure nothing stays hidden
    const safety = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => (el.dataset.shown = "1"));
    }, 2600);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearTimeout(safety);
    };
  }, []);
}
