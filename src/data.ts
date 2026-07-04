export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Our Brands", href: "#brands" },
  { label: "Why Ward", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { num: "15+",   label: "Years of trusted work" },
  { num: "5",     label: "Specialized divisions" },
  { num: "99.9%", label: "Network uptime" },
  { num: "24/7",  label: "Support & monitoring" },
];

export const SERVICES = [
  {
    title: "IT Infrastructure",
    tag: "Building strong connections",
    mono: "IT",
    image: "/assets/svc-it.jpg",
    desc: "Network design, servers, cabling, and cloud — the backbone that keeps your business connected and running.",
    points: ["Network & server architecture", "Structured cabling", "Cloud & backup"],
  },
  {
    title: "Security Solutions",
    tag: "Protecting what matters",
    mono: "SS",
    image: "/assets/svc-security.jpg",
    desc: "Surveillance, access control, and monitoring engineered to keep your people, property, and data safe.",
    points: ["CCTV & surveillance", "Access control", "24/7 monitoring"],
  },
  {
    title: "Systems Integration",
    tag: "Solutions that work together",
    mono: "SI",
    image: "/assets/svc-integration.jpg",
    desc: "We connect the moving parts — hardware, software, and networks — into one system that works as a whole.",
    points: ["Unified platforms", "Automation", "Ongoing optimization"],
  },
];

export interface SisterBrand {
  name: string;
  kicker: string;
  image: string;
  pos: string;
  accent: string;
  cta: string;
  ctaHref: string;
  tags: string[];
  desc: string;
}

// Sister-brand showcase. Built By Ward + Jay Ward Muscle came over from the design.
// Ward Capital added per the updated four-brand family.
export const BRANDS: SisterBrand[] = [
  {
    name: "Jay Ward Muscle",
    kicker: "Fitness & Coaching",
    image: "/assets/brand-muscle.jpg",
    pos: "center 30%",
    accent: "#cfd8e0",
    cta: "Train with us",
    ctaHref: "https://app.jalenward.com",
    tags: ["Strength coaching", "Personal training", "Programming"],
    desc: "Strength training and personal coaching that builds discipline and results — the same engineering mindset, applied to the human body.",
  },
  {
    name: "Built By Ward",
    kicker: "Roofing & Restoration",
    image: "/assets/brand-roofing.jpg",
    pos: "center 35%",
    accent: "#c9d4dc",
    cta: "Get a roof quote",
    ctaHref: "https://builtbyward.com",
    tags: ["Roofing", "Repairs", "Full restoration"],
    desc: "Roofing, repairs, and full restoration done right the first time. Weather-tested craftsmanship that protects your home for years.",
  },
  {
    name: "Ward Capital",
    kicker: "Funding & Capital",
    image: "/assets/brand-it.jpg",
    pos: "center 40%",
    accent: "#b7c7d3",
    cta: "Explore capital",
    ctaHref: "https://wardcapital.com",
    tags: ["Growth capital", "Acquisitions", "Long-term wealth"],
    desc: "Fueling growth, acquisitions, and long-term wealth through strategic capital solutions for contractors and entrepreneurs.",
  },
];

export const VALUES = [
  { mark: "◆", title: "Engineered",  desc: "Every job is planned, measured, and documented before a single cut." },
  { mark: "◈", title: "Connected",   desc: "Five divisions, one point of contact and one standard of quality." },
  { mark: "▲", title: "Reliable",    desc: "On time, on budget, and standing long after we leave the site." },
  { mark: "●", title: "Local",       desc: "A team that answers the phone and shows up when you need them." },
];

export const CONTACTS = [
  { mark: "☎", label: "Phone",        value: "(555) 014-2200" },
  { mark: "✉", label: "Email",        value: "hello@wardtechsystems.com" },
  { mark: "⌖", label: "Service Area", value: "Regional · On-site & remote" },
];

export const FOOTER_COLS = [
  { head: "Technology", items: ["IT Infrastructure", "Security Solutions", "Systems Integration"] },
  { head: "Brands",     items: ["Jay Ward Muscle", "Built By Ward", "Ward Capital", "Partner With Us"] },
  { head: "Company",    items: ["About", "Careers", "Contact", "Support"] },
];

export const DIVISIONS = ["IT Infrastructure", "Security Solutions", "Systems Integration", "Other"];
