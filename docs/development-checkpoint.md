# Fit Shop V1.1 development checkpoint

## Baseline

- Cloudflare Pages project `fit-shop` uses GitHub integration, root `/`, output `.`, and a blank build command. The V2 checkpoint recorded production branch `main` and canonical deployment `734bf696-3c14-4450-9edb-cc82b9bf4b80`.
- On December 3, 2026, the live [production Pages homepage](https://fit-shop.pages.dev/) matched the homepage blob from `f2a45c4e4e53c11fbb1c7b117d848343771a74e5` byte for byte. The [custom apex](https://fitshoprepair.com/) adds Cloudflare email obfuscation. The local `baseline/production-before-v2` tag records the same commit.
- V1.1 branches directly from that commit. The V2 branch `revision/v2` and its [owner preview](https://revision-v2.fit-shop.pages.dev/) remain at `e18282826d00700572d77f4b53772946e4a4632b`. Its historical research, owner review, and QA documents are available on that branch.
- The V1.1 target is the isolated `revision/v1.1` branch preview. Push only `HEAD:refs/heads/revision/v1.1`. Verify the branch alias, `X-Robots-Tag: noindex`, and unchanged production and V2 responses after the push.

## Brand assets

| Asset | Use |
| --- | --- |
| `fit-shop-logo.png` | Unchanged 1536 × 1024 supplied RGBA artwork. SHA-256 `e472516777b60f5771bafbf714953632a622f6a103f14a3dca11314936c3afb4`. |
| `assets/fit-shop-logo-{charcoal,white}.{png,webp}` | 1457 × 765 full lockups with transparent backgrounds, preserved lettering and proportions, and cleaned antialiased edges. |
| `assets/fit-shop-header-{charcoal,white}.webp` | 512 × 120 compact treatments. These use the original symbol and lettering in one line and omit the fine-print tagline at header scale. |
| `assets/fit-shop-footer-white.webp` | 435 × 228 optimized full lockup used in the footer. |
| `assets/fit-shop-symbol-{charcoal,white}.png` | 256 × 256 standalone wrench and dumbbell. |
| `assets/favicon.{ico,png}` | Symbol on a charcoal tile. ICO includes 16, 32, and 48 px variants. PNG is 48 px. |
| `assets/fit-shop-social.jpg` | 1200 × 630 social image with the full white lockup using V1 charcoal and red. |

The web-ready lockups use transparent raster exports to preserve the supplied contours. The supplied PNG remains the source for future derivatives.

## Compatible technical updates

- Retained all four V1 photos and their placement, with local AVIF compression and a smaller mobile hero. The photo IDs and original positioning remain traceable to the base commit. V1's Barlow Condensed and DM Sans are served locally with their font licenses.
- Preserved V1 navigation and added focus transfer on mobile selection, Escape focus restoration, and a JavaScript-disabled contact and navigation fallback. The form validates whitespace-only required fields and announces its email-draft handoff.
- Added branch-aware social imagery, site icons, sitemap and robots files. Existing canonical and local business structured data remain in place.
- Carried over the V2 Pages public-file allowlist, preview indexing headers, clickjacking protection, content security policy, and referrer and MIME controls. The original www-to-apex redirect preserves the path and query.

## Next revisions

Use the V1 visual foundation. Verify business wording and permissions before publishing manufacturer or Johnson Health Tech references. Develop original company photography, service-area and service details, and contact workflows in separate owner-reviewed revisions.

## Verification

Chromium checks on December 3, 2026 covered widths from 320 to 1920 px. There was no horizontal overflow, header overlap, broken image, unresolved section link, or candidate console error. Desktop and mobile axe scans returned zero violations. Mobile navigation passed keyboard selection and Escape focus restoration. The main content stayed at the same vertical position while script loading was delayed. Tested JavaScript-disabled layouts kept navigation and direct contact links available.

The contact form rejected blank, whitespace-only, and malformed input. Valid sample input generated one correctly encoded email draft, including punctuation and accented text. No email was sent. The local Wrangler runtime verified the www redirect, both preview hostname types, production host behavior, the route allowlist, security headers, and preview-host social metadata.

| Lighthouse lab run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| V1 live, mobile | 89 | 92 | 96 | 92 | 3.63 s | 0.024 | 0 ms |
| V1.1 local Pages, mobile | 97 | 100 | 100 | 100 | 2.53 s | 0.005 | 85 ms |
| V1 live, desktop | 98 | 92 | 96 | 92 | 0.98 s | 0.020 | 0 ms |
| V1.1 local Pages, desktop | 100 | 100 | 100 | 100 | 0.68 s | 0.000 | 0 ms |

These single Lighthouse runs used the live V1 apex and a local Pages runtime for V1.1, so the timings include environment differences. Browser reports, source screenshots and paired comparisons are in `~/fit-shop-qa/v1.1-checkpoint/`. The production reference captures are in `~/fit-shop-qa/baseline/`.

Hosted verification found brief overflow at the desktop breakpoint before the display font loaded with scripting disabled. The follow-up keeps three service cards in their original layout and allows their contents to fit from 701 to 750 px. A font-blocked browser test passed nine widths with scripting enabled and disabled.
