# @freedomfoundrs: 30 days of Instagram carousels

19 December 2026 to 17 January 2027, one carousel a day (7–8 slides, 1080×1350).

- **Audience:** established professionals (financial advisers, mortgage brokers, accountants, consultants, coaches) doing $20K+/month whose new clients nearly all come from referrals.
- **Framework:** the Freedom Flywheel. A · Get Known (fixes Invisible), B · Earn Trust (fixes Commoditised), C · Win Clients (fixes Unpredictable). Promise: 7 new ideal clients in 90 days.
- **Slide order on every post:** slides 1–2 hook → stack → payoff → CTA (comment **FLYWHEEL** for the lead magnet, or follow).
- **Weeks:** 1 the problem and the Flywheel · 2 Get Known · 3 Earn Trust · 4 Win Clients · last 2 days wrap-up.
- **Link in bio (lead magnet):** https://link.getcmm.com/preview/ft5KEk5P3qGPespMnVlG

| File | What it is |
|---|---|
| `posts.js` | All slide copy and captions. Edit here. |
| `captions.md` | Generated: every slide's text, caption and hashtags, by day. |
| `render.js` | Renders the PNG slides in brand colours and fonts. |
| `captions.js` | Regenerates `captions.md` from `posts.js`. |

Rendered PNGs are delivered as a zip download, not stored in the repo.

To re-render after editing `posts.js`: `node captions.js captions.md`, then `node render.js <out-dir> <fonts-dir>` (needs Playwright and the Playfair Display 600 / Inter 400 + 600 woff2 files from `@fontsource`).

Licensed professions: posts stay general (no personal advice). Proof and testimonial posts tell people to check their licensee's or professional body's rules.
