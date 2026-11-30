# Fit Shop

Static website for a fitness equipment repair and maintenance business serving Houston and Greater Houston. This branch contains V2 for owner review on a [Cloudflare Pages branch preview](https://revision-v2.fit-shop.pages.dev/).

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [127.0.0.1:8000](http://127.0.0.1:8000/). The site has no build step or runtime dependencies. Use `wrangler pages dev .` when testing the Pages middleware.

The service form prepares a draft in the visitor’s email application. The visitor reviews and sends it from there. The website stores no submissions and has no request endpoint. Keep direct phone and email actions available. A future submission endpoint can reuse the form fields and replace the draft handoff.

## Content and assets

- `index.html` contains the homepage sections, contact markup and structured data. The equipment section can list approved manufacturers after the owner confirms the public wording and logo rights.
- `styles.css` defines the design tokens, layout and responsive styles. Optimized visual assets live in `assets/`.
- When a standalone service or area page has enough verified content, give it a unique title, description, canonical URL and internal links. Add it to `sitemap.xml` and the public routes in `functions/_middleware.js`.
- The Pages middleware redirects the production `www` hostname to the apex. It keeps repository documentation outside the public route allowlist and adds preview-only `noindex` headers. Indexable metadata uses the approved production domain.

## Review and deployment

See [the development checkpoint](docs/development-checkpoint.md) for production evidence and preview deployment details, [competitive research](docs/competitive-research.md) for design rationale, [QA](docs/qa.md) for verification, and [owner review](docs/owner-review.md) for business and asset decisions.

V2 review deployments use only the `revision/v2` branch. Production changes require separate owner authorization.
