# Sterling Memories: Homepage

A static homepage (HTML, CSS and a small JavaScript file, with no build step), built from the Linen design
`Luxury_DJ_Homepage` (`assets/design/design-reference.png`).

## Preview locally

```bash
cd sterling-memories
python3 -m http.server 8000
```

Then open http://localhost:8000. Use a local server rather than double-clicking the file: the icons
are loaded as CSS masks, and browsers block those on `file://` pages.

## Structure

```
index.html            Homepage
css/styles.css        All styles (palette and fonts are defined at the top)
js/main.js            Mobile menu, services dropdown, scroll reveal, testimonial carousel, hero video loader
assets/img/           Hero, service, intro, portrait and CTA images (generated with Linen), plus the SM monogram (SVG)
assets/icons/         UI, feature and social icons (generated with Linen; tinted in CSS)
assets/design/        The design reference. It is a spec only; do not ship it.
```

Fonts: Cormorant Garamond (headlines), Jost (labels and body text), Marcellus (wordmark) and Allura (the
"DJ Sterling" signature), all from Google Fonts.

## Placeholders to replace before launch

Every item below appears in the page as **[bracketed text]** or is marked with a `PLACEHOLDER` comment in `index.html`.
The brief says not to invent awards, statistics or testimonials, so none of these should go live as they are.

| # | Section | What's needed from the client |
|---|---------|-------------------------------|
| 1 | Hero video | Edited event reel (silent, loopable, 1080p H.264 MP4, about 10–20 MB). Save it as `assets/video/hero.mp4` and set `data-src="assets/video/hero.mp4"` on the `<video>` tag. Until then the hero image is shown. |
| 2 | Hero image | Currently AI-generated. If possible, replace it with a real frame or photo of DJ Sterling performing, which also serves as the video poster. |
| 3 | Awards banner | **Four verified items only:** awards, association memberships and the review rating, each with official badge artwork and permission to use it. The design mock shows The Knot, WeddingWire, NACE and a 5.0 Google rating. Use these only if they are real and current. |
| 4 | Meet DJ Sterling: photo | A real professional portrait or event photo of DJ Sterling. `assets/img/dj-portrait.webp` is a generated stand-in. |
| 5 | Meet DJ Sterling: copy | Short bio, verified professional experience, and his entertainment philosophy in his own words. |
| 6 | Experience highlights | Verified number for "Event Experience" (events performed or years in business), or remove the number. |
| 7 | Testimonials | Three or more real client quotes, with names or event types the clients have approved. Add more `<figure class="slide">` blocks as needed; the carousel adapts. |
| 8 | Footer | Email, phone, service area, and the social media URLs. |
| 9 | Service images | Generated stand-ins. Real event photography is better where available. |
| 10 | Service copy | Drafted descriptions. The client should review them. |

## Pages linked but not yet built

`about.html`, `contact.html` (also used by "Book an Inquiry", "Check Availability" and "Start Planning"), and
`services/weddings.html`, `corporate.html`, `school-dances.html`, `private-celebrations.html`, `special-events.html`.
The contact page needs a decision on where inquiries go (email, CRM, or a booking tool).
