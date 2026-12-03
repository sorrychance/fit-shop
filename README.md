# Fit Shop

Static website for Greater Houston fitness equipment repair and maintenance. The live V1 design is the visual foundation for incremental work. Review the [V1.2 development checkpoint](docs/v1.2-checkpoint.md) for service organization, QA, and preview workflow. The [V1.1 development checkpoint](docs/development-checkpoint.md) records the approved baseline and brand assets.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [127.0.0.1:8000](http://127.0.0.1:8000/). The site has no build step or runtime dependencies. Use `wrangler pages dev .` to test Pages middleware.

The service form opens a prefilled email for the visitor to review and send. It stores no submissions. During QA, intercept the handoff or inspect the draft with sample data and leave the message unsent.

## Content and assets

- `index.html` contains the homepage content, contact form, metadata, and business structured data.
- The content-hashed stylesheet linked from `index.html` retains the V1 layout, typography, and photo placement. `assets/` contains the optimized original photography, licensed fonts, and web-ready logo variants.
- `fit-shop-logo.png` is the original supplied artwork. Keep it byte-for-byte intact.
- For future public pages, update the sitemap, canonical metadata, and Pages route allowlist. Keep source artwork, internal docs, and repository files outside that allowlist.

## Review and deployment

Push owner-review updates only to `revision/v1.2`. Cloudflare Pages serves the dedicated branch preview with a `noindex` header. Production changes require separate authorization. V2 research and QA remain on `revision/v2`.
