# Satyam Pandey — Portfolio

An editorial portfolio for **Satyam Pandey**, a Java backend developer and B.Tech Computer Science student at Sandip University, Nashik.

Built with **React 19**, **Vite** and **Tailwind CSS**. The visual language is ink, warm paper and a single lime signal accent: oversized type, hairline rules, a 12-column grid and a request-lifecycle diagram that describes the backend path.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

---

## Stack

- React 19 (function components and hooks only)
- Vite 8
- Tailwind CSS 3 for utility layout, plus a small design-token layer in `src/index.css`
- Lucide React for interface icons
- Nodemailer behind a Vercel serverless function for the contact form

---

## Project structure

```text
├── api/
│   └── contact.js                # Serverless SMTP handler (POST /api/contact)
├── public/
│   ├── favicon-sp.svg            # Monogram favicon
│   ├── og-image-2026.jpg         # 1200×630 social card
│   ├── profile.jpg               # Schema.org / meta image
│   ├── projects/                 # Authentic project screenshots (WebP)
│   ├── resume.pdf                # Previous resume (kept as-is)
│   └── Satyam_Pandey_Resume.pdf  # Current resume linked across the site
├── src/
│   ├── assets/profile.jpg        # About portrait
│   ├── components/
│   │   ├── Header.jsx            # Fixed header, scroll state, mobile dialog
│   │   ├── Hero.jsx              # Name, role, CTAs, facts, request trace
│   │   ├── RequestTrace.jsx      # Request-lifecycle visual
│   │   ├── About.jsx             # Statement, portrait, fact list
│   │   ├── Experience.jsx        # ThinkBuild internship
│   │   ├── Skills.jsx            # Six skill groups + foundations
│   │   ├── Projects.jsx          # Alternating project layouts + layer map
│   │   ├── Education.jsx         # CGPA and academic rows
│   │   ├── Achievements.jsx      # Practice stats, certifications, leadership
│   │   ├── Contact.jsx           # Email, copy action, validated form
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx    # Shared chapter heading
│   │   └── Reveal.jsx            # IntersectionObserver scroll reveal
│   ├── constants/links.js        # Every external URL and contact detail
│   ├── data/portfolioData.js     # All section copy and data
│   ├── App.jsx                   # Section composition
│   └── index.css                 # Tokens, layout, components, responsive rules
├── index.html                    # SEO, Open Graph, JSON-LD, fonts
└── tailwind.config.js            # Colour and font tokens
```

---

## Editing content

- **Copy, skills, projects, education, achievements** → `src/data/portfolioData.js`
- **Links, email, phone, resume path** → `src/constants/links.js`
- **Colours, type scale, spacing** → `:root` tokens at the top of `src/index.css`
- **Document metadata and social cards** → `index.html`

Nothing in the components hardcodes personal text, so content edits stay in one place.

---

## Design notes

- **Palette:** ink `#0a0c0a`, paper `#efeadd`, signal `#c8f25a`, rust `#b9552f`.
- **Type:** Archivo for everything structural, Instrument Serif Italic for the name and asides, JetBrains Mono for micro-labels.
- **Rhythm:** sections alternate dark ink and warm paper; the contact section is a full-bleed signal block. Dividers are 1px rules rather than cards.
- **Motion:** one hero rise, one scroll reveal and a slow request trace pulse. Everything is disabled under `prefers-reduced-motion: reduce`.
- **Accessibility:** skip link, semantic landmarks and heading order, visible focus rings, labelled form fields, a focus-trapped mobile dialog, decorative diagrams hidden from assistive technology.
- **Responsive:** 12-column desktop, a condensed tablet layout with the trace as a horizontal strip, and a single-column mobile layout. No horizontal scrolling at 360–1920px.

---

## Contact form

The form posts JSON (`name`, `email`, `subject`, `message`) to `/api/contact`. Locally, `vite.config.js` mounts the same handler so development matches production.

Set these in `.env` (see `.env.example`) or in Vercel → Settings → Environment Variables:

| Variable | Description |
| :--- | :--- |
| `SMTP_HOST` | e.g. `smtp.gmail.com` |
| `SMTP_PORT` | `587` (or `465` for TLS) |
| `SMTP_USER` | authenticated mailbox |
| `SMTP_PASSWORD` | app password |
| `CONTACT_TO` | recipient inbox |

Without them the endpoint returns a configuration error and the form shows it inline.

---

## Deploying

1. Push the repository to GitHub.
2. Import it in Vercel; the Vite preset builds `dist/`.
3. Add the SMTP variables above.
4. Point the domain and update the canonical/OG URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml` if the domain changes.
