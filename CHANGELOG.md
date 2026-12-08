# Changelog — jmbldr.com

## v1.3.3 — 2026-12-08
- Primary address is now **www.jmbldr.com** (Netlify's recommendation when DNS stays at GoDaddy). Canonical links, sitemap and structured data updated. Netlify forwards jmbldr.com to www automatically.

## v1.3.2 — 2026-12-08
- About page headline: "We build rentals like we'll be the ones maintaining them."

## v1.3.1 — 2026-12-08
- About page wording: finishes are about placement, not avoidance. "Spend where renters pay" now reads "Finishes placed where renters see and feel them most, so every dollar raises what the unit can rent for." Check #02 updated to match, and the first principle is now "Durability where it counts."
- Footer link "About Julion" renamed "About us".

## v1.3.0 — 2026-12-08
**About page leads with the company, then the founder**
- New top section with the mission with the mission in a white card (same layout as the other pages).
- New "Our vision" section with four principles: durability where it counts, spend where renters pay, numbers in the open, owner on every job.
- "Meet the founder" (headshot and quote) now follows, then "Why I build" unchanged, then the rest of the page as before.
- Page address is now **/about/**. The old /about/julion-bell/ redirects there automatically.
- **Files removed:** the `about/julion-bell/` folder. If it's already on GitHub, delete that folder there (the redirect covers old links either way).

## v1.2.0 — 2026-12-08
**One site, not three**
- Same header menu on every page: How it works · What we build · Projects · Public partners · About · Free feasibility review. The page you're on is underlined.
- Public partners hero rebuilt to match the homepage: full-width photo (the finished Apopka home) under a brown overlay, headline on the left, white "Capability Statement" card on the right.
- Removed the large logo watermark and the boxed construction photo from the old Public partners hero.

## v1.1.2 — 2026-12-08
- Google Analytics 4 (G-654HWKX890) on every page.
- Lead tracking: each form submission records a `generate_lead` event with the form name (feasibility-review or public-partner-inquiry).
- Phone and email taps record `phone_click` and `email_click`.

## v1.1.1 — 2026-12-08 (ready to launch)
- Connected both forms to Formspree: feasibility review (mjyrklpy) and public partner inquiry (xdezkbpg).
- Capability statement created (letter PDF, sent separately) to answer the "Request our capability statement" buttons on the public partners page.

## v1.1.0 — 2026-12-08
**Motion (tasteful, never blocks reading)**
- Hero: background photo settles with a slow zoom; headline, buttons and the review card rise in on load.
- Sections, photos and cards fade up as you scroll, with siblings arriving in sequence.
- "How it works": the copper line above each step draws across as it appears.
- Hover: buttons lift, cards rise with a soft shadow, photos zoom slightly.
- Header gains a soft shadow once you scroll; anchor links stop below the sticky header.
- Form fields glow copper when selected.
- Visitors who set "reduce motion" on their device see no animation; with JavaScript off, everything shows normally.

**Review fixes**
- Apopka completion date now "March 2026" everywhere (homepage said April, partners page said Spring; homeowners moved in March).
- Founder and field-lesson quotes now use curly quotes like the rest of the site.
- New full footer on every page: page links, address, phone, email, LinkedIn and Facebook, counties served. Helps visitors and local search.

## v1.0.1 — 2026-12-08
- Forms now use **Formspree** instead of Netlify Forms (same setup as before).
- Forms send in the background and open /thank-you/. If sending fails, an error message gives the email and phone number.
- Each email arrives with its own subject line: "New feasibility review request" or "New public partner inquiry".
- Spam protection switched to Formspree's `_gotcha` field.

## v1.0.0 — 2026-12-08 (first build)
First production build, made from the approved design.

**Pages**
- Homepage: build-to-rent positioning, free feasibility review offer, who we work with, what we build, in-the-field photos, student housing and Apopka case studies, process, founder strip, contact form.
- Public & nonprofit partners: program delivery, Apopka CDBG case study with before/after and four build-stage photos, consultant testimonial, inquiry form.
- About Julion Bell: story, 5 things I check, what I won't cut corners on, credentials, hand-off photo and off-the-clock bio.
- Thank-you page and 404 page.

**Function**
- Phone layout: sticky header with a Menu button, resized headings and photos, before/after pairs stack.
- Redirects: /about → /about/julion-bell/, /public → /public-partners/.

**Search**
- Page titles, descriptions, canonical URLs, social share images.
- Structured data: GeneralContractor on every page, Person (Julion Bell) on the About page, linked to LinkedIn, Facebook and The Apopka Chief article.
- sitemap.xml and robots.txt.
- Photos renamed with descriptive file names, resized for web, location data removed.

**Not yet included**
- Google Business Profile link (add once the profile exists).
