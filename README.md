# Brar Caterers — brarcaterers.in

Static website for Brar Caterers, Mohali, served by GitHub Pages (custom domain in `CNAME`). No build step.

- `index.html` home, `about-us/index.html` Our story (`/our-story.html` and `/about/` redirect there)
- `css/styles.css`, `js/main.js` (GSAP + ScrollTrigger + Lenis from CDNs; the page still works without them)
- `images/` event photos (WebP), `images/preview.jpg` link-preview image
- `js/config.js` optional Supabase keys for the event planner; while empty, briefs are sent on WhatsApp
- `supabase/schema.sql` `catering_enquiries` table for the planner

Design and history of the redesign: `aknovadigital/brar-caterers-preview`.
