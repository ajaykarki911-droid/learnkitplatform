# LearnKit — prototype platform

A static, multi-page prototype for LearnKit: a subscription video platform
teaching the grade 9/10 Nepal (SEE) curriculum — Mathematics, Science and
Social Studies — through short build-along videos paired with one-page
visual guides.

No build step, no server, no database — plain HTML/CSS/JS so it deploys
as-is on GitHub + Vercel. Everything sits flat with no subfolders, so it's a
simple drag-and-drop or `git add .` upload.

## ⚠️ Important: this is a demo, not a real backend

- **Student accounts** are created and stored in *your browser's*
  localStorage only (`auth.js`). There is no server, no real password
  check, and no data shared between devices or visitors. Don't use real
  passwords when demoing this.
- **Admin login** uses a hardcoded demo credential checked in the browser
  (`admin@learnkit.com.np` / `learnkit2026`) — fine for a college project
  demo, not something to ship with those credentials visible in real life.
- **The "Add a lesson" admin form** writes to localStorage on the admin's
  own browser only — it does not update the live site for other visitors.
- **Course videos** are real YouTube videos (Khan Academy / CrashCourse)
  used as stand-ins for LearnKit's own future build-along videos.

For a real version: replace `auth.js` with real authentication (e.g.
Firebase Auth, Supabase, or a small Node/Express API), move course data to
a real database, and swap the demo admin check for a proper login.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Landing page: pitch, pivot story, 5 sample lesson guides, how it works |
| `courses.html` | Subject tabs (Maths/Science/Social Studies) × grade filter, video modal, free/locked gating |
| `pricing.html` | Subscription plans (Free, Monthly, Yearly, School) |
| `auth.html` | Student sign up / log in (demo, localStorage-based) |
| `dashboard.html` | Logged-in student dashboard: plan, progress, continue watching |
| `admin-login.html` | Admin login (demo credentials shown on the page) |
| `admin.html` | Admin dashboard: stats, student roster, course library, add-lesson form |

## Run locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub + Vercel

```bash
git init
git add -A
git commit -m "LearnKit prototype platform"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main --force
```

Then go to [vercel.com/new](https://vercel.com/new), import the repo, choose
framework preset **Other** (static site, no build command), and deploy.

## Project structure

```
index.html, courses.html, pricing.html, auth.html,
dashboard.html, admin-login.html, admin.html   — pages
styles.css                                      — design system, shared by all pages
script.js                                        — homepage interactions (nav, lightbox)
data.js                                          — course/subject/topic data + video IDs
auth.js                                          — demo auth & subscription state helpers
courses.js                                       — courses page logic (tabs, gating, modal)
logo.png, favicon.png                            — brand assets
balloon-car.jpg, seismograph.jpg, paper-plane.jpg,
electroscope.jpg, water-prism.jpg                — sample lesson guide images
vercel.json                                      — hosting config (clean URLs)
```

## Customizing

- **Swap in real videos**: edit the `videoId` fields in `data.js` to your
  own YouTube video IDs (the part after `v=` in a YouTube URL).
- **Change pricing**: edit the plan cards in `pricing.html` and the
  `LK_PLANS` object in `auth.js` (keep the keys — `free`, `monthly`,
  `yearly`, `school` — in sync between the two).
- **Add more lesson guide images**: drop a new image file in the project
  root and add a matching `<article class="exp-card">` block in
  `index.html`'s experiments section.
- Brand colors and fonts are CSS custom properties at the top of
  `styles.css` under `:root`.
