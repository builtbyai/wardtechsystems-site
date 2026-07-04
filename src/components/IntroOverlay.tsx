import { useEffect, useRef, useState } from "react";

export function IntroOverlay({ onDone }: { onDone: () => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [fading, setFading] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const end = () => {
    if (fading) return;
    setFading(true);
    // Slightly shorter than the CSS transition so the overlay unmounts a beat early
    window.setTimeout(onDone, 1200);
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => { /* autoplay can be blocked, that's fine */ });
    const watchEnd = () => {
      if (v.duration && v.currentTime >= v.duration - 0.7) end();
    };
    v.addEventListener("timeupdate", watchEnd);
    return () => v.removeEventListener("timeupdate", watchEnd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !soundOn;
    setSoundOn(next);
    const v = videoRef.current;
    if (v) {
      v.muted = !next;
      if (next) v.play().catch(() => { /* user may have to interact again */ });
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#070c14",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        transition:
          "opacity 1.3s cubic-bezier(.55,0,.1,1), transform 1.3s cubic-bezier(.55,0,.1,1), filter 1.3s ease",
        opacity: fading ? 0 : 1,
        transform: fading ? "scale(1.04)" : "scale(1)",
        filter: fading ? "blur(8px)" : "blur(0px)",
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        preload="auto"
        onEnded={end}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      >
        <source src="/assets/intro.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          boxShadow: "inset 0 0 260px rgba(7,12,20,0.55)",
        }}
      />
      <button
        onClick={toggleSound}
        className="wts-btn-ghost"
        style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-95px)" }}
      >
        ♪ {soundOn ? "Sound On" : "Sound Off"}
      </button>
      <button
        onClick={end}
        className="wts-btn-ghost"
        style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(28px)" }}
      >
        Skip Intro →
      </button>
    </div>
  );
}
