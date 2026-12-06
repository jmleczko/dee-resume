# Dee Olomajeye Dragon — resume site

Scroll-driven profile site served as static assets from a Cloudflare Worker.

- `public/index.html` — content
- `public/styles.css` — design (self-hosted Bricolage Grotesque + Source Serif 4, OFL)
- `public/main.js` — hero parallax, pinned quote reveal, sticky Senti story panel
- Respects `prefers-reduced-motion`.

## Deploy
Live at https://deedragon.j2creations.com. Connected to Cloudflare Workers Builds: every push to `main` deploys.
Manual: `npm install && npx wrangler deploy`.

## Phase 2
Contact form: Worker route `POST /api/contact`, Turnstile, `send_email` binding locked
to her verified Gmail, sending from an Email Routing subdomain (not the root
j2creations.com, whose MX points to Hostinger).
