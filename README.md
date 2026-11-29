# DataNinjas website

Static marketing site for dataninjas.co, built with [Astro](https://astro.build). No database, no CMS account, nothing to pay for beyond hosting.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the finished site to dist/
```

## Where to edit things

| What | File |
|---|---|
| Company details, email, phone, booking link, form endpoint, client names, credentials | `src/data/site.ts` |
| Founder names, roles, bios, photos, LinkedIn | `src/data/site.ts` (`founders`) |
| The four Microsoft Fabric offers: copy, prices, deliverables, steps, FAQs | `src/data/offers.ts` |
| Data services pages (vendor-neutral) and the Power BI / Purview pages | `src/data/capabilities.ts` — keep `services` free of single-vendor wording |
| Microsoft Fabric page | `src/pages/microsoft-fabric.astro` |
| Privacy, cookie and terms wording | `src/pages/privacy.astro`, `cookies.astro`, `terms.astro` |
| Blog posts | `src/content/insights/*.md` — one Markdown file per post |
| Case studies | `src/content/case-studies/*.md` — one Markdown file per case study |
| Privacy notice | `src/pages/privacy.astro` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` variables) |
| Logo | `src/components/Logo.astro` |
| Photos and logo files | put them in `public/` (e.g. `public/team/chidi.jpg` → `/team/chidi.jpg`) |

To publish a new blog post, copy an existing file in `src/content/insights/`, change the front matter (title, date, topic) and write the text below it. Set `draft: true` to hide a post.

## Booking and forms

- **Booking:** set `bookingUrl` in `src/data/site.ts` to your Calendly or Cal.com link. The booking page then shows that calendar. Until then, it shows a request form.
- **Forms** (call request and checklist sign‑up): set `formEndpoint` to a Formspree, HubSpot or Netlify Forms endpoint. Until then, forms open the visitor's email app addressed to info@dataninjas.co.

## Deploy

The site is plain static files, so any static host works. Recommended: **Cloudflare Pages** or **Netlify** (both free for commercial sites).

1. Push this folder to a GitHub repo.
2. In Cloudflare Pages or Netlify, create a new site from that repo.
3. Build command: `npm run build` · Output directory: `dist`
4. You get a preview URL. Check it before touching the domain.

Old URLs from the previous site (`/updates`, `/meet-the-team`, `/careers`, `/booking`) redirect to the new pages via `public/_redirects` (Netlify, Cloudflare) or `vercel.json` (Vercel).

## Point dataninjas.co at the new site

The site runs on Cloudflare Workers. A Workers custom domain needs Cloudflare to run the domain's DNS, so the nameservers move from GoDaddy to Cloudflare. The domain stays registered (and paid for) at GoDaddy, and email stays on Microsoft 365.

1. Cloudflare → Add a domain → `dataninjas.co` → Free plan. Check the scanned DNS records include the email records below, set to **DNS only** (grey cloud):
   - MX `@` → `dataninjas-co.mail.protection.outlook.com` (priority 0)
   - TXT `@` → `NETORG18928020.onmicrosoft.com`
   - TXT `@` → `v=spf1 include:secureserver.net -all`
   - CNAME `autodiscover` → `autodiscover.outlook.com`
   - plus anything else on GoDaddy's DNS page (DKIM `selector1/2._domainkey`, `_dmarc`, etc.)
2. GoDaddy → dataninjas.co → DNS → Nameservers → Change → enter Cloudflare's two nameservers. Turn DNSSEC off first if it is on.
3. Wait for Cloudflare's "dataninjas.co is now active" email.
4. In Cloudflare DNS, delete the old website records (A `@` → `216.198.79.193` and CNAME `www` → Vercel).
5. Workers & Pages → dataninjas-web → Settings → Domains & Routes → Add → Custom domain: `dataninjas.co`, then again for `www.dataninjas.co`. HTTPS is automatic.

## Before launch checklist

- [ ] Replace every `[bracketed]` placeholder (search the repo for `[`)
- [ ] Paste the real text of the three existing articles into `src/content/insights/`
- [ ] Replace the example case studies with real ones (with client permission)
- [ ] Confirm permission for each client name in `site.ts`
- [ ] Add booking link and form endpoint
- [ ] Final privacy notice wording, reviewed
- [ ] Add analytics (GA4 or Plausible) to `src/layouts/Base.astro`
- [ ] Logo SVG and founder photos
