# Fit Shop V2 development checkpoint

## Production baseline

Captured before V2 development from the GitHub branch, authenticated Cloudflare Pages metadata, and public HTTPS responses. The repository is [sorrychance/fit-shop](https://github.com/sorrychance/fit-shop).

| Item | Verified baseline |
| --- | --- |
| Production branch | `main` |
| Production commit | `f2a45c4e4e53c11fbb1c7b117d848343771a74e5` |
| Local baseline tag | `baseline/production-before-v2` |
| Cloudflare Pages project | `fit-shop` |
| Canonical production deployment | `734bf696-3c14-4450-9edb-cc82b9bf4b80` |
| Production deployment URL | [734bf696.fit-shop.pages.dev](https://734bf696.fit-shop.pages.dev/) |
| Production domain | [fitshoprepair.com](https://fitshoprepair.com/) |
| WWW alias behavior | `www.fitshoprepair.com` redirects to the apex, preserving the query string |
| Pages project hostname | [fit-shop.pages.dev](https://fit-shop.pages.dev/) serves the production content |
| Cloudflare source and build | GitHub integration, root `/`, output `.`, blank build command, branch previews enabled |

The following fingerprints are SHA-256 of HTTP response bytes before V2. The project hostname and production deployment URL matched the Git blob exactly. Cloudflare applies response transformations on the custom apex.

| Response | HTTP | SHA-256 |
| --- | --- | --- |
| Apex homepage | 200 | `9b2a309d53c432e3153ae17436c8e529ecee4af7f94b2416c7c397954a4c23b9` |
| Pages project and production deployment homepages | 200 | `9e0831864f7043d66f07fdd96069e4a06066096a26e01468a7690b5634d0c931` |
| Apex CSS | 200 | `7cf0ce2627be3be3886c2c25c5e248f26bb77e8822fa1af03611a4d44bd1eb9c` |
| Apex JS | 200 | `d3819502b814e3aaf346a10acfbea5001b0ebdb985a8d46758ea7fa7044c0cb7` |

## V2 preview

- Source branch: `revision/v2`.
- [Stable owner review URL](https://revision-v2.fit-shop.pages.dev/).
- Cloudflare classifies this Git deployment as a preview because only `main` is configured for production. Each deployment also has a unique URL. The stable alias will follow subsequent successful deployments on `revision/v2`.
- The revision is recorded by the Git commit that contains this checkpoint. Deployment verification and measured results are in [QA](qa.md).
- Resume by inspecting `git status`, verifying the branch and current Cloudflare preview settings, and running the checks in [README](../README.md). To publish an authorized update, push only `HEAD:refs/heads/revision/v2`.
- Preview responses carry an `X-Robots-Tag: noindex` header. The middleware fallback targets subdomains of `fit-shop.pages.dev`, including the stable branch alias and unique deployment URLs. The canonical production custom domain is outside that rule. Crawlers can reach the header, and the sitemap lists the canonical production URL.
- Production release requires a separate approval. The reviewed Git revision can be used as a release candidate after the owner confirms the content and supplies any final assets.

[Cloudflare Pages preview deployment documentation](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
