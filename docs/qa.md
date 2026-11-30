# Fit Shop V2 independent QA

The pre-deployment gate passed on November 30, 2026. The review used Wrangler Pages dev 4.119.0, Chromium 159, Playwright 1.65.1, axe-core 4.14.1, and Lighthouse 13.6.0. Browser checks used emulated viewport sizes and an isolated Chromium profile.

## Browser and accessibility

| Viewport width | Navigation | Horizontal overflow | Chromium errors | axe WCAG 2.1 A/AA violations |
| ---: | --- | ---: | ---: | ---: |
| 320 px | Menu | 0 px | 0 | 0 |
| 375 px | Menu | 0 px | 0 | 0 |
| 390 px | Menu | 0 px | 0 | 0 |
| 768 px | Menu | 0 px | 0 | 0 |
| 1024 px | Inline | 0 px | 0 | 0 |
| 1440 px | Inline | 0 px | 0 | 0 |
| 1920 px | Inline | 0 px | 0 | 0 |

- Ten distinct in-page links resolve at every width. Both responsive WebP images decode and have descriptive alternative text. The large hero source loads at 1920 px and the smaller source at the other tested widths.
- Keyboard checks covered the visible skip link and focus transfer to main content, menu toggling with Enter, Escape with focus restoration, and menu collapse after following a link. Expanded-menu scans also passed at 320, 390, and 768 px. The final closed-page scans each passed 28 automated checks.
- Initial QA caught a duplicate equipment field ID and two wordmark labels that omitted visible text. The final scans confirmed both corrections.
- The first hosted mobile run found a header shift while the menu script loaded. With the script response held, the top of the main content moved from 162 to 69 px. After the CSS correction it stayed at 69 px through script loading. Navigation and direct contact links remained available in a JavaScript-disabled browser.
- Full-page desktop and mobile captures were visually reviewed for spacing, text wrapping, hierarchy, imagery, and form layout.

## Contact

All 37 contact assertions passed across 390 px and 1440 px, including required fields, email format, whitespace-only input, validation recovery, and each service card’s form preset. The test intercepted the generated mailto URL before launching an app and verified the recipient, subject, selected service and sample text, including reserved characters and line breaks. Draft creation made zero network requests. Phone and email link destinations match the published business contacts. The JavaScript-disabled check confirmed visible contact links and navigation with the form hidden.

## SEO and Pages behavior

- Verified the page title, description, single primary heading, canonical URL, social metadata, XML sitemap, and crawlable robots file. Parsed the `Organization` and `Service` JSON-LD and checked the business contact, provider reference, and Houston and Greater Houston coverage.
- Local Pages requests with a preview hostname returned `X-Robots-Tag: noindex`, rendered the preview-host social image URL, and kept the apex canonical. Requests with the apex hostname used indexable headers and apex social metadata. The www test preserved the requested path and query when redirecting.
- Local Pages verified HTTP 200 for homepage, assets, sitemap, and robots file. Repository instructions, Git metadata, function source, and internal QA documentation returned HTTP 404. The preview sent a same-origin content security policy, `nosniff`, and a strict origin referrer policy.

## Lighthouse lab results

The local production-intent tests used the built site through Wrangler without the preview host’s indexing restriction. The V1 comparison is a public Pages mobile lab run. Hosting and cache conditions differ between the V1 and V2 runs.

| Run | Performance | Accessibility | Best practices | SEO | FCP | LCP | CLS | TBT | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| V1 public Pages, mobile | 91 | 93 | 100 | 92 | 1.68 s | 3.44 s | 0.035 | 0 ms | 541.6 kB |
| V2 local Pages, mobile | 100 | 100 | 100 | 100 | 0.76 s | 1.67 s | 0.000 | 0 ms | 184.9 kB |
| V2 local Pages, desktop | 100 | 100 | 100 | 100 | 0.27 s | 0.39 s | 0.000 | 0 ms | 184.8 kB |

Lighthouse flagged 17 KiB of possible mobile image savings and 150 ms of simulated render-blocking savings. These are lab measurements. Browser and accessibility coverage consists of Chromium emulation, automated axe checks, and the manual layout and keyboard checks described above.

The hosted preview tests and production comparison are recorded alongside the owner-review screenshots.
