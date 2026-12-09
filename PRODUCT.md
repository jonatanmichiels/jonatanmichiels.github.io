# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone who looks Jonatan Michiels up professionally: recruiters, hiring managers, potential collaborators, colleagues, and acquaintances checking his background. Jonatan is not actively job hunting; the site is a reliable, always-current online CV rather than a lead-generation funnel. Visitors arrive from a link (LinkedIn, an email signature, a search) and want to quickly understand who he is, what he works with, and where he has worked.

## Product Purpose

A single-page personal profile and CV for Jonatan Michiels, a senior full-stack developer from the Bruges region of Belgium. It exists to give a credible, accurate professional presence on his own domain. Success means a visitor leaves with a clear, trustworthy picture of his experience and can reach him via LinkedIn if they want to.

## Positioning

- Senior full-stack developer with 10+ years of experience, centered on React, TypeScript, Ruby, and Ruby on Rails.
- Domain experience in regulated healthcare software (kidney health and dialysis: NephroFlow web application, QualityDesk test software at NephroFlow NV and Nipro Digital Technologies Europe) and in edtech (Brightbook at Lichtvis, supporting classroom teaching).
- Craft and frontend quality: "precision, discipline, and a strong eye for detail". The site itself should be evidence of that claim.

## Operating Context

- Hosted on GitHub Pages at the custom domain `carreer.joweb.be` (see `CNAME`).
- Viewed on desktop and mobile, typically after following a link from LinkedIn or a search.
- Local preview: `python3 -m http.server 8000` from the project root.

## Capabilities and Constraints

- Plain static HTML, CSS, and JavaScript: `index.html`, `style.css`, `script.js`. No framework and no build step; keep it that way.
- Single page. No blog or multi-page structure.
- `script.js` computes current age from the birth date and the footer year at runtime.
- Content sections today: header (photo, name, title, LinkedIn, then location, age and driver's licence as quieter metadata), About, Skills (grouped: Core, Frontend, Testing, Data & tooling), Experience (reverse-chronological employment, 2016 to present), Education, Volunteering (Kazou, 2012–2020), Languages, footer with LinkedIn.
- Nipro Digital Technologies Europe took over NephroFlow NV; the two roles are the same product, NephroFlow.
- English only.
- Open: projects or case studies may be added to the page later; none exist yet.

## Brand Commitments

- Name: Jonatan Michiels. Title: Senior Full-Stack Developer.
- Profile photo: `profile.jpg`.
- Voice: factual, concise, first-person-free CV prose; self-description anchored on precision, discipline, and attention to detail.
- Only contact channel published: LinkedIn (`https://www.linkedin.com/in/jonatan-michiels-b7a545b3/`).

## Evidence on Hand

- Work history, education, skills, and languages in `index.html`.
- Profile photo `profile.jpg`.
- No project case studies, screenshots, testimonials, client logos, or metrics exist. Do not fabricate them; leave room for real case studies to be added later.

## Product Principles

1. Accuracy over persuasion: every claim is factual and verifiable; no invented numbers or endorsements.
2. The page is the proof: precision and attention to detail must show in the build itself, not only in the copy.
3. Scannable in seconds: role, stack, domain experience, and history should be clear at a glance.
4. Simple to maintain: plain static files that Jonatan can update by hand.
