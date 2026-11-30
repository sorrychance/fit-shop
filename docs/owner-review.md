# Fit Shop V2 owner review

## Design and content

V2 puts service, audience, geography, and contact choices on one fast page. Residential repair, commercial repair, and preventative maintenance each have a dedicated section and a request path. One navigation structure serves the homepage sections and leaves room for dedicated pages when enough verified material is available. The preview uses local imagery and fonts, a typographic wordmark, and a locally composed email draft. The technical structure stays within the existing static Pages deployment.

[Competitive research](competitive-research.md) · [Development checkpoint](development-checkpoint.md) · [QA and performance](qa.md)

## Business information to confirm

The site uses the supplied business name, phone, email, Greater Houston positioning, and residential, commercial, and maintenance scope. The owner can review the remaining items together before release.

| Topic | Owner input |
| --- | --- |
| Coverage | Confirm communities, ZIP codes, travel boundaries and any visit restrictions. Houston and Greater Houston are public copy. |
| Equipment | Confirm the brands, models, and equipment types Fit Shop accepts, including whether the old site's treadmills, ellipticals, exercise bikes, rowers, and strength equipment examples reflect current scope. |
| Commercial work | Confirm which facility types, inspections, maintenance frequencies, and arrangements can be described publicly. |
| Company history | Confirm family ownership wording and whether a founding year or experience claim is documented. The previous site displayed “20+ years.” |
| Johnson Health Tech | Confirm approved public naming, relationship wording, any equipment or brand scope, any referral workflow, and logo permission in writing. The preview equipment section leaves room for approved entries. |
| Contact expectations | Confirm hours, availability, expected reply time, service steps, pricing disclosure and any warranties before adding claims. |
| Credibility assets | Obtain permissions for testimonials, job photos, customer references, and any partner marks before publishing them. |

## Photos and identity assets

- Hero replacement — a real technician at work inspecting equipment, composed horizontally with the subject near the middle for mobile cropping. An unobstructed 3:2 original at 2400px wide or larger gives room for responsive derivatives.
- Commercial image — a wide photograph from an approved site, taken at equipment height with clear separation between the foreground and background. Obtain the facility's consent if recognizable.
- Supporting library — a technician portrait, a residential equipment service visit, a commercial visit, and a few close-up details of tools or equipment. Confirm customer consent and remove readable serial numbers, screens, and other identifiers.
- Primary logo — vector SVG for dark and light backgrounds, with clear-space guidance. Provide an approved compact mark for mobile, favicon, and social use. Supply transparent high-resolution PNGs as raster fallbacks.
- Social card — an approved landscape image or branded composition in 1200×630 format. Use the official mark when supplied.

The preview uses a temporary text wordmark and a typographic favicon. Update the header and footer wordmark links in `index.html` with the approved assets, the icon in `assets/favicon.svg`, and the social card at `assets/social.jpg`. Set explicit image dimensions and retain the accessible Fit Shop link name.

## Current illustration sources

Four prior Unsplash image hotlinks were identified in the production CSS. V2 replaces them and the external social photo with local derivatives of two original generated illustrations. The new images are labeled as illustrative in the experience. Images represent types of settings and equipment, with no implication that they show Fit Shop staff, facilities, or jobs. Image generation used the built-in imagegen tool.

- Hero and social derivatives: `assets/hero-1600.webp`, `assets/hero-800.webp` and `assets/social.jpg`.
- Supporting illustration: `assets/service-800.webp`.

<details>
<summary>Image generation prompts</summary>

**Hero**

> Use case: photorealistic-natural. Generate one original wide 3:2 editorial hero image for Houston fitness-equipment repair website Fit Shop. A believable close framing of the hands and charcoal work-shirt forearms of a technician inspecting an opened modern black treadmill motor housing with a small unbranded orange-handled ratchet. No faces or identity. Main subject centrally framed to tolerate mobile crop. Smooth visual depth with secondary silhouettes of gym cardio equipment deep in background. Bright side daylight across black and gunmetal surfaces, beautifully textured grounded equipment and professional service environment, black, muted warmth and very restrained red-orange accents. Restrained documentary photography, sharp at main subject, no clutter. No logos, writing, watermarks, overlays or graphics. Single image. The photo illustrates the kind of work and will be presented as illustrative, not a Fit Shop photo.

**Supporting image**

> Use case: photorealistic-natural. A wide 3:2 editorial photograph for a Houston fitness equipment service website. Empty modern commercial gym at morning light, a row of handsome unbranded graphite treadmills and farther back neatly spaced cardio equipment, viewed diagonally from equipment level; emphasize the tactile treadmill surfaces in the near foreground and repetition receding into depth. Refined industrial space, charcoal metal, muted warm concrete, quiet daylight through broad workshop-like windows, realistic modest facility, negligible ornament. No people, no logos, no writing, no overlays or watermark. Single image, composed for broad central crop. The photograph is illustrative and does not depict the business's actual customers or facilities.

</details>

## Future roadmap

1. Review approved copy, service coverage, logo, photos, and Johnson wording. When one service or community has distinct verified examples and helpful content, add an indexable page, navigational links, and a sitemap entry.
2. Replace the draft handoff with an approved server-side request endpoint once there is an agreed recipient, privacy notice, retention policy, and plan for spam prevention. Add richer equipment details, photo uploads with size and type checks, and appointment requests when the operational process is ready.
3. After the intake workflow is established, evaluate privacy-conscious analytics, notifications, and an authenticated dashboard for handling requests.
4. Validate manufacturer referrals, commercial maintenance scheduling, and customer portal needs with real workflows before adding account or database infrastructure.
