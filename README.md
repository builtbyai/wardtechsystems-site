# wardtechsystems-site

The studio site for Ward Tech Systems — React + Three.js on Cloudflare Pages.

**Live:** [wardtechsystems.com](https://wardtechsystems.com)

---

## Why it exists

The marketing/contact surface for the products shipped under Ward Tech Systems (ImpactIQ, Insurtech System), plus the canonical home for my resume at `/resume`.

## What it does

- Serves the studio landing page and the single-file resume at `/resume`
- Deploys as a static Cloudflare Pages build with no server-side runtime

## Stack

- **Frontend:** TypeScript, React 19, Three.js, Vite
- **Infra:** Cloudflare Pages

## Getting started

```bash
git clone https://github.com/builtbyai/wardtechsystems-site.git
cd wardtechsystems-site
npm install
npm run dev
```

Open http://localhost:5173.

## Deploy

```bash
npm run build
wrangler pages deploy dist --project-name wardtechsystems-site
```

## License

MIT

---

*Built by [Jalen Ward](https://linkedin.com/in/jalen-ward-tx) · [wardtechsystems.com](https://wardtechsystems.com)*
