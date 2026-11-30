# Fit Shop

Static website for Fit Shop, a family-owned fitness equipment repair and maintenance business serving Greater Houston.

## Preview locally

From this directory, run any static file server. For example:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The site has no build step or runtime dependencies and can be deployed as static assets on Cloudflare Pages.

The Pages middleware redirects `www.fitshoprepair.com` requests to the apex domain while leaving `fit-shop.pages.dev` available for previews and backup.

## Service requests

The form validates the required fields in the browser and opens a prefilled email addressed to `fitshoprepair@gmail.com`. It does not submit data to a server. A hosted form endpoint or a Cloudflare Worker can be added later if direct web submissions are needed.

## Before launch

- Replace the temporary stock fitness imagery in `styles.css` with Fit Shop's own approved photos when available.
- Confirm the exact service-area cities, availability, and whether any equipment brands or models should be listed.
- Add a privacy notice if the service request flow is changed to collect information through a hosted backend.
- Confirm the domain and business contact details before publishing.
