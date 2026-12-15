# Kruger Co. Weddings & Portraits

The standalone, photo-first site for Kruger Co.'s wedding, engagement, senior and family work. Commercial and video work stays on [krugercoproductions.com](https://krugercoproductions.com).

**Stack:** [Astro](https://astro.build) (static), a Cloudflare Worker that serves the site and runs the form endpoints in `/functions/api`, PhotoSwipe lightbox. Photos are optimized automatically at build time into AVIF/WebP in several sizes.

## Everyday tasks

| I want to… | Do this |
|---|---|
| **Add photos to a gallery** | Drop full-res JPG/WebP files into `src/assets/photos/<group>/` (`wedding`, `couples`, `proposal`, `seniors`, `family`). Name them descriptively, e.g. `clear-lake-wedding-sunset-01.jpg`. They're sorted by filename. |
| **Add a real wedding story** | Make a new folder of photos under `src/assets/photos/`, then copy `src/content/featured/garden-gazebo-wedding.md`, change the front matter (`group:` = the folder name, `cover:` = which photo), and write the story. |
| **Add a review** | Copy `src/content/testimonials/_example.md` to a new file without the underscore and paste the real review. The home page and Kind Words page show reviews automatically once at least one exists. |
| **Add a location page** | Copy any file in `src/content/locations/`. Each one becomes `/locations/<filename>`. Write unique copy for every town, because duplicated copy hurts SEO. |
| **Change prices** | Change them in the **krugercoproductions.com admin** (Packages / Quote Builder). This site reads the same data, live in the package builder and at every deploy for the package cards. |
| **Add a hero video** | Export a short (10–20 s), silent, 1920px, ~4–8 MB MP4 (+ WebM if possible) and put it in `public/media/`, or host it on Cloudflare R2/Stream. Then set `HERO_VIDEO` at the top of `src/pages/index.astro`. |
| **Add a wedding film** | Upload to YouTube and put the video id in a `<Video youtube="…">` (or `film:` in a featured story). Players load only when clicked, so pages stay fast. |
| **Find placeholders** | Search the code for `label="` and `[Lane,`. Each placeholder shows a soft "coming soon" box on the site. |

## Inquiries

- **Package builder** → `POST /api/quote-request` → forwarded into the existing *Admin → Quote Requests* inbox on krugercoproductions.com (Lane gets the same email as today). If that's unreachable, it's emailed via Resend instead.
- **Inquiry form** → `POST /api/inquiry` → emailed to Lane via Resend, plus a confirmation to the client. If Resend isn't configured yet, it falls back to the main site's quote inbox.
- **Check your date** buttons → Lane's Unscripted booking portal.

Cloudflare Worker variables (Workers & Pages → krugercoweddingsandphotography → Settings → Variables and Secrets):

| Name | Value |
|---|---|
| `RESEND_API_KEY` | *(secret)* Resend API key |
| `INQUIRY_FROM` | Verified sender, e.g. `Kruger Co. Weddings <hello@your-domain.com>` |
| `INQUIRY_TO` | Optional; defaults to Lane's inbox |

## Develop & deploy

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + build to dist/
npm run preview    # run dist/ + /functions locally with Wrangler
```

Hosting: its own Cloudflare Worker, `krugercoweddingsandphotography`, deployed by Cloudflare's Git integration on every push. `wrangler.jsonc` runs `npm run build` and serves `dist/`; `worker/index.ts` routes `/api/*` to the handlers in `/functions/api`. The `*.workers.dev` address sends a noindex header. When the domain is ready, add it under the Worker's Settings → Domains & Routes. Set `SITE_URL` to the final domain (used for canonical URLs, sitemap and schema), and update the sitemap line in `public/robots.txt`.
