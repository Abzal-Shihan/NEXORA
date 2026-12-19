---
name: nexora-website
description: Use whenever working on the NEXORA education-consultancy website, including React pages, college/course discovery, college profiles, enquiry flows, responsive styling, visual refreshes, accessibility, or frontend bug fixes. Keep changes consistent with the existing Nexora experience and verify them in this Vite app.
---

# Nexora Website

Use this skill for design and implementation work in the Nexora site. The site helps students explore colleges and courses in Kerala and Karnataka, view institution profiles, and contact the guidance team.

## Project map

- React 19 and Vite 8; run commands from the `nexora` project directory.
- `src/App.jsx` defines routes: `/`, `/courses`, `/courses/:id`, and `/contact`.
- `src/pages/Home.jsx` and `Home.css` implement the landing page and preferred-college carousel.
- `src/pages/Courses.jsx` and `Courses.css` implement the searchable, location-filtered directory.
- `src/pages/CollegeDetails.jsx` and `CollegeDetails.css` implement profiles, course selection, and admission enquiries.
- `src/pages/Contact.jsx` implements general enquiries through a WhatsApp-prepared message.
- `src/data/colleges.js` is the source of truth for college IDs, locations, descriptions, courses, and links.
- `src/components/Navbar.jsx` owns shared navigation; `Footer.jsx` is shared across routes; `ScrollEffects.jsx` applies route scroll and reveal behavior.
- `src/index.css` defines base tokens and rules; `src/theme.css` applies the current global plum/purple theme and shared page styles.

## Brand and design direction

- Keep the visual language polished, welcoming, and education-focused: deep plum backgrounds, purple/lavender accents, soft gradients, restrained glass effects, and clear high-contrast content.
- Existing theme values include `#0b0618`, `#10051f`, `#16082f`, lavender `#d7b4ff`, and purple `#b46cff`. Reuse the current CSS variables and established component patterns rather than introducing a competing palette.
- Use DM Sans for interface/body text and Playfair Display for expressive headings, as loaded in `index.html`.
- Maintain generous spacing, readable type, clear calls to action, and a responsive layout. Check both desktop and narrow mobile behavior when changing layout.
- Some page styles retain older cream/navy declarations that are overridden by `theme.css`. Inspect the active cascade before copying or changing colors; avoid broad CSS rewrites when a local adjustment is enough.

## Behavior and content

- Preserve the current routes and user flows unless the request explicitly changes them. Use React Router `Link`/`NavLink` for internal navigation.
- Keep directory filtering/search behavior aligned with `src/data/colleges.js`; use stable college IDs for profile links.
- Do not invent college facts, course offerings, eligibility, fees, admission dates, rankings, or guarantees. Render only supplied data; when facts are missing, use the existing enquiry-oriented fallback or ask for verified content.
- College enquiry forms currently validate required fields and open a prefilled WhatsApp message. They do not submit to a site database. Keep that distinction clear in UI copy and do not imply data is stored.
- The Contact page also prepares a WhatsApp message; do not imply the site stores enquiries or invent email/address contact details.
- Retain the existing WhatsApp contact destination unless the user explicitly provides a replacement.
- Use semantic controls, associated form labels, useful image alt text, visible focus states, and clear empty/error states. Preserve reduced-motion support when adding animation; use the existing Framer Motion and scroll-reveal patterns judiciously.

## Implementation workflow

1. Inspect the affected page, its stylesheet, shared theme, route, and data source before editing.
2. Make the smallest coherent change in source files. Follow local formatting and reuse existing components, CSS variables, icons, and dependencies.
3. Keep generated output such as `dist/` out of source changes; Vite recreates it during production builds.
4. From `nexora`, run `npm run lint` and `npm run build` for frontend changes. Start the development server with `npm run dev`; if Vite reports an existing server/lock, use the already-running URL instead of starting duplicates.
5. Summarize changed behavior and validation results. Report any unverified visual or content assumptions.
