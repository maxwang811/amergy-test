# Amergy Solar Website

React rebuild of [www.amergysolar.com](https://www.amergysolar.com/) (formerly a WordPress site). Stack:

- [Vite](https://vitejs.dev/) + [React 19](https://react.dev/) + React Router 7
- SCSS (no CSS framework — the original Bootstrap-style grid classes are reimplemented in `src/styles/_layout.scss`)
- [Swiper](https://swiperjs.com/) for the regions carousel on the home page
- [`@react-google-maps/api`](https://react-google-maps-api-docs.netlify.app/) for the Contact page maps
- [`react-markdown`](https://github.com/remarkjs/react-markdown) for News posts
- Deployed on [Vercel](https://vercel.com/) with a single Node serverless function (`api/contact.js`) for the contact form

## 1. Local development

```bash
npm install
cp .env.example .env   # add your Google Maps key here
npm run dev            # http://localhost:5173
```

`npm run build` produces a static `dist/` ready for any static host. `npm run preview` serves the production build locally (without the serverless function).

## 2. Project layout

```
api/                       Vercel serverless functions
  contact.js               POST /api/contact — relays the form to Resend
public/                    Static assets shipped as-is
  images/{portfolio,team,regions,business,icons,misc,hero,banner}/
  video/home.mp4           (Git LFS pointer — 34 MB; downloads on deploy)
  fonts/                   Tahoma family
  favicon.{ico,svg}
src/
  main.jsx  App.jsx
  layout/                  Header.jsx, Footer.jsx, FloatingActions.jsx
  components/              Reusable building blocks
  pages/                   One file per route
  data/
    projects.json          Project Portfolio — edit to add / reorder photos
    team.json              Team bios — edit to swap headshots and copy
  content/news/*.md        News posts (one Markdown file = one post)
  lib/news.js              Frontmatter parser + post collection helpers
  styles/
    main.scss              Imports every other partial
    _variables.scss        Brand colors / breakpoints / mixins
    _reset.scss            Tahoma fonts, normalize
    _layout.scss           .container / .row / .col-md-* grid shim
    _header.scss _footer.scss _floating.scss
    pages/_home.scss _about.scss _team.scss _portfolio.scss _contact.scss _news.scss
reference/                 Gitignored — original WordPress templates + uploads, kept locally for media sourcing only
```

## 3. Updating Project Portfolio photos

The portfolio grid (and home-page preview) is driven by a single JSON file:
[`src/data/projects.json`](src/data/projects.json).

To add a new project:

1. Drop the photo into `public/images/portfolio/` (any name; spaces are fine).
2. Open `src/data/projects.json` in your editor (or directly on GitHub — `.` → `,`).
3. Add a new entry. Required fields are **bold**:

   ```jsonc
   {
     "id": "new-site-slug",             // unique
     "name": "Site Name",                // optional — shows on hover
     "capacity": "NJ 500KW",             // optional — sub-label
     "image": "/images/portfolio/new-site.jpg", // path under public/
     "category": "rooftop",              // "rooftop" | "ground" | "canopy"
     "featured": true                    // optional — true = appears on the home grid
   }
   ```

4. Commit and push. Vercel auto-deploys.

To reorder: drag the entries up or down in the file — order in the JSON is the order on the page.
To remove: delete the entry (and optionally the file from `public/images/portfolio/`).

## 4. Publishing a News post

News posts live in [`src/content/news/`](src/content/news) as Markdown files. The filename becomes the URL slug.

1. Create `src/content/news/YYYY-MM-DD-my-post-slug.md`.
2. Use this frontmatter (top of the file):

   ```markdown
   ---
   title: "Your Post Title"
   date: 2026-05-21
   category: "BLOG POSTS"            # or "PRESS RELEASES" etc.
   image: /images/news/cover.jpg     # optional cover image, dropped into public/images/news/
   excerpt: "Short summary that appears on the list page."  # optional
   ---

   Write Markdown here. **Bold**, _italic_, [links](https://example.com),
   ## headings, bullet lists, blockquotes — all supported.
   ```

3. Commit and push. The post appears immediately at `/news-list/your-post-slug`.

The sidebar on `/news-list` is generated from every distinct `category` value, so you can introduce new categories simply by writing them in the frontmatter.

### Editing entirely from a browser

If you don't want to clone the repo locally:

1. Go to `github.com/<your-org>/amergy-solar-website`.
2. Navigate to `src/content/news/` and click **Add file → Create new file** (or **Edit** an existing one).
3. Paste the frontmatter + body, hit **Commit changes** to the `main` branch.
4. Vercel's GitHub integration will rebuild and deploy automatically.

## 5. Deploying to Vercel

1. Create a Vercel project pointing at this repo. Vercel auto-detects Vite.
2. Under **Settings → Environment Variables** add:

   | Variable | Value |
   | --- | --- |
   | `VITE_GOOGLE_MAPS_KEY` | Google Maps JS API key (HTTP referrer restricted to your domain + `*.vercel.app`) |
   | `RESEND_API_KEY` | Resend API key — get one at <https://resend.com> (free tier) |
   | `CONTACT_TO` | `info@amergysolar.com` (or wherever submissions should land) |
   | `CONTACT_FROM` | `"Amergy Solar Website <noreply@amergysolar.com>"` once you've verified the domain in Resend; `Amergy Solar <onboarding@resend.dev>` works in dev |

3. Each `git push` to `main` triggers a production deploy. PR branches get preview URLs automatically.

## 6. Useful npm scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Build into `dist/` |
| `npm run preview` | Locally preview `dist/` |
| `npm run lint` | ESLint (React + hooks) |

## 7. Reference / original WordPress files

The original WordPress theme templates (PHP + SCSS) and the WP media library
live in `reference/`. That directory is **gitignored** — it stays on your
machine for sourcing images and verifying layouts but never ships to Vercel.
If you need to recover a project image, look in
`reference/uploads/<year>/<month>/`.
