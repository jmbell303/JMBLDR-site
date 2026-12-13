# Changelog — jmbldr.com

## v1.4.7 — 2026-12-12
- About page, "Why I build": names and links the other companies. "my home building company, Jay Martice Homes" links to marticehomes.com; "a property management business, Parkside Management Group" links to parksideorlando.com. Both open in a new tab.
- Fact box under the heading now reads "2016 · Remodeling and building since."

## v1.4.6 — 2026-12-10
- Fixed: on phones, the small round headshot in the About page signature was being stretched into a tall oval by the mobile photo-sizing rule. Round photos are now excluded from that rule.

## v1.4.4 — 2026-12-09
- Homepage "What we build" cards: illustration area about 25% shorter and drawings slightly smaller, so the five cards feel lighter.
- The house drawings now draw themselves in as you scroll to them, and redraw in copper with a small lift when you hover a card (the card still rises with a soft shadow).

## v1.4.3 — 2026-12-09
- About page, check #02: added "or overspent in one area."
- About page, check #03 rewritten for clarity: rent isn't the only income; an accessory unit, rent-by-the-room layout or paid storage is cheap to plan and expensive to add later.

## v1.4.2 — 2026-12-09
- About page, "The best part of the job": the line is now a quote, signed with a small headshot, "Julion Bell, Founder, J.M. Bell Construction," so it reads as you speaking.

## v1.4.1 — 2026-12-09
- Homepage "What we build": added **Single-family rentals** as the first card, with its own house drawing. The five cards now sit three on top, two below.

## v1.4.0 — 2026-12-09
**Photos**
- Homepage Apopka "After" is now the professional photo of the finished home, with the lawn toned down to look natural (`apopka-home-finished.jpg`).
- The ribbon-cutting family photo is enhanced and its patchy lawn greened up; it replaces the old version on the Public partners page (same file name) and moves to "The best part of the job" on the About page.
- Kitchen selfie removed from the About page.
- **File removed:** `assets/img/julion-bell-homeowners-apopka.jpg`. If it's on GitHub, you can delete it (nothing links to it anymore).

**About page: "Why I build" redesigned**
- Same words, now a 4-step story timeline: Where it started → What the rentals taught me → The problem (brown callout) → Why J.M. Bell Construction exists.
- Heading column stays in view while you read (desktop), with three quick facts: 2016 first remodel, 1,000s of maintenance requests, 100s of turnovers.
- Each step fades in with its timeline dot as you scroll.

## v1.3.4 — 2026-12-09
- Redirects from the old site's addresses so Google (and old links) land on the new pages: /about-us → /about/, /contact-us and /contact → contact form, /services and /our-services → What we build, /projects, /portfolio and /gallery → Projects.
- **Only file changed:** `netlify.toml`.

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
