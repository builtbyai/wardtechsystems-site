import { useState } from "react";
import { CONTACTS, DIVISIONS } from "../data";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sentName, setSentName] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    division: "IT Infrastructure",
    message: "",
  });

  const onField = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSentName(form.name || "there");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      style={{ padding: "120px 28px", maxWidth: 1240, margin: "0 auto" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: 50,
          alignItems: "start",
        }}
        className="wts-contact-grid"
      >
        <div data-reveal>
          <p style={eyebrow}>Contact</p>
          <h2 style={sectionTitle}>
            Start a<br />conversation.
          </h2>
          <p style={lead}>
            Whether you're scoping a build-out or stuck on a workflow problem,
            we'll take a look and get back to you.
          </p>
          <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 18 }}>
            {CONTACTS.map((c) => (
              <div key={c.label} style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <div
                  style={{
                    width: 44, height: 44, borderRadius: 10,
                    background: "rgba(61,165,255,0.12)",
                    border: "1px solid rgba(61,165,255,0.32)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, color: "#3da5ff",
                  }}
                >
                  {c.mark}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10, letterSpacing: 2,
                      color: "#5a78a0", textTransform: "uppercase",
                    }}
                  >
                    {c.label}
                  </div>
                  <div style={{ fontSize: 14, color: "#eef3f7", marginTop: 2 }}>
                    {c.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal>
          {submitted ? (
            <div
              style={{
                padding: "44px 36px",
                borderRadius: 14,
                border: "1px solid rgba(61,165,255,0.4)",
                background:
                  "linear-gradient(180deg, rgba(20,40,70,0.6), rgba(12,22,40,0.6))",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 44,
                  color: "#3da5ff",
                  textShadow: "0 0 20px rgba(61,165,255,0.6)",
                  marginBottom: 18,
                }}
              >
                ✓
              </div>
              <h3
                style={{
                  fontFamily: "'Saira Condensed', sans-serif",
                  fontSize: 28, fontWeight: 700, color: "#eef3f7",
                  textTransform: "uppercase", letterSpacing: 0.5,
                  marginBottom: 12,
                }}
              >
                Thanks, {sentName}.
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "#aab8c6", maxWidth: 380, margin: "0 auto" }}>
                Your message is in. We'll get back to you within one business day.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              style={{
                padding: 32,
                borderRadius: 14,
                border: "1px solid rgba(120,150,180,0.18)",
                background: "linear-gradient(180deg, rgba(20,30,46,0.5), rgba(12,18,28,0.5))",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <label style={labelStyle}>Name</label>
                  <input className="wts-input" name="name" required value={form.name} onChange={onField} placeholder="Your name" />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input className="wts-input" name="email" type="email" required value={form.email} onChange={onField} placeholder="you@company.com" />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Division</label>
                <select className="wts-input" name="division" value={form.division} onChange={onField}>
                  {DIVISIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Message</label>
                <textarea
                  className="wts-input"
                  name="message"
                  required
                  value={form.message}
                  onChange={onField}
                  rows={4}
                  placeholder="What are you trying to build?"
                />
              </div>
              <button type="submit" className="wts-btn-primary" style={{ marginTop: 6 }}>
                Send Message
              </button>
              <p style={{ fontSize: 11, color: "#5a78a0", textAlign: "center", marginTop: 4 }}>
                We reply within one business day.
              </p>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .wts-contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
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
  fontSize: 16, lineHeight: 1.6, color: "#aab8c6", maxWidth: 480,
};
const labelStyle: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 10, letterSpacing: 2,
  color: "#5a78a0", textTransform: "uppercase",
  marginBottom: 6, display: "block",
};
