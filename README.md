# jmbldr.com — J.M. Bell Construction website

Static site. No build step. Netlify serves this folder as-is. Forms go through Formspree.

## Pages
| URL | File |
|---|---|
| / | index.html |
| /public-partners/ | public-partners/index.html |
| /about/julion-bell/ | about/julion-bell/index.html |
| /thank-you/ | thank-you/index.html (shown after a form is sent, hidden from Google) |
| 404 | 404.html |

## Launch checklist (first time only)

### 1. Formspree
- [x] Two forms created and sending to connect@jmbldr.com.
- [x] Form IDs are already in this build: feasibility review `mjyrklpy` (homepage), public partner inquiry `xdezkbpg` (public partners page).
- [ ] In each Formspree form's settings, add `jmbldr.com` (and your netlify.app link while testing) under allowed domains.
- How it works: the page sends the form in the background and then opens /thank-you/. If sending fails, a message asks the visitor to email or call instead. A hidden `_gotcha` field blocks most spam bots.

### 2. GitHub
- [ ] Create a new repo, e.g. `jmbldr-site` (private is fine).
- [ ] Upload everything in this zip to the repo root (index.html must sit at the top level).

### 3. Netlify
- [ ] Add new site → Import from Git → pick the repo.
- [ ] Build command: leave empty. Publish directory: `.` (already set in netlify.toml).
- [ ] Deploy, open the netlify.app link, click through all pages, and send a test from each form.

### 4. Domain
- [ ] Netlify → Domain management → Add domain → jmbldr.com (and www.jmbldr.com).
- [ ] At your domain registrar, update DNS to what Netlify shows.
- [ ] Wait for HTTPS to turn on (automatic, usually under an hour).
- [ ] **Email warning:** keep your existing MX records when you change DNS, or connect@jmbldr.com can stop receiving mail. If you switch to Netlify nameservers, add the MX records in Netlify DNS first.

### 5. Google
- [ ] Google Search Console → add jmbldr.com → verify (DNS TXT record).
- [ ] Submit the sitemap: `https://jmbldr.com/sitemap.xml`.
- [ ] Test structured data at https://search.google.com/test/rich-results (homepage and About page).
- [ ] Create the Google Business Profile, then ask Claude to add its link to the site's structured data.

### 6. Analytics (Google Analytics 4, G-654HWKX890)
- [ ] After launch, open GA4 → Reports → Realtime and visit the site to confirm it's counting.
- [ ] Admin → Events: once `generate_lead` appears (after the first test form), toggle **Mark as key event**. Do the same for `phone_click`.
- [ ] Admin → Data filters: add your own IP as internal traffic so your visits don't count.

## Making changes
Ask Claude for a new version. Each release is a zip named `jmbldr-site-vX.Y.Z.zip` with an updated CHANGELOG.md. Upload the changed files to GitHub; Netlify redeploys automatically.

- Version numbers: X = redesign, Y = new page or section, Z = text, photo or setting fixes.
- Photos live in `assets/img/` with descriptive names (helps Google Images).
- Images are cached for 7 days; CSS/JS refresh on each release through `?v=`.
