# انجمن علمی کامپیوتر — Landing Page

Mobile-first landing page for the **Computer Science Scientific Association**,
Imam Mohammad Baqer Technical Faculty (Sari), Mazandaran National University of Skills.
Designed to be opened from a QR code.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (Framer Motion) · Lucide React.

## Quick start

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Requires Node.js 20 or newer.

## Project structure

```
src/
  assets/            association-logo.png, faculty-logo.jpg, university-logo.png
  components/        Header, Hero, SocialLinks, SocialCard, InstitutionalIdentity, Footer, icons
  config/
    socialLinks.ts   ← all social URLs live here
    identity.ts      ← names and taglines (Persian / English)
  styles/global.css  design tokens, background, glass/logo-plate styles
public/              favicon.png, og-image.png
.github/workflows/deploy.yml
```

## Change the social media links

Open `src/config/socialLinks.ts` and edit the `url` of each entry. That is the only place URLs exist.

- A non-empty `url` renders a clickable card (opens in a new tab).
- An empty `url: ""` renders a disabled "به‌زودی" (coming soon) card with **no link**.

## Replace the logos

Replace the files in `src/assets/` keeping the same names, or change the imports at the top of
`Header.tsx`, `Hero.tsx` and `InstitutionalIdentity.tsx`:

| File | Used for |
| --- | --- |
| `association-logo.png` | Primary logo (header + hero) |
| `faculty-logo.jpg` | Faculty affiliation (header + affiliation section) |
| `university-logo.png` | University (affiliation section) |

The logos are displayed untouched with `object-fit: contain`. The association and faculty logos are
black on white, so they sit on a light rounded "plate" to stay legible on the dark theme. If you
replace them with transparent-background versions, keep the plate or remove the `logo-plate` class.
If you change a logo's dimensions, update the `width`/`height` attributes on its `<img>` (they
prevent layout shift).

**Eitaa icon:** Telegram and Instagram use their official glyphs; Eitaa has no public icon set, so a
neutral message icon is used. To use the official mark, add its SVG and swap it in `components/icons.tsx`.

## Deploy to GitHub Pages

1. Create a repository under the association's GitHub account/organization and push this project to the `main` branch.
2. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab). `.github/workflows/deploy.yml`
   installs dependencies, builds, uploads `dist/` and deploys it.
4. The site appears at `https://<account>.github.io/<repository>/`. Use this URL for your QR code.

### Repository name and Vite base path

`vite.config.ts` uses a **relative base (`./`)**, so the build works under any repository name
(project pages, `user.github.io`, or a custom domain) with no edits — the site is a single page without routing.

If you prefer an absolute base, build with an environment variable:

```bash
VITE_BASE=/your-repo-name/ npm run build
```

and add `env: { VITE_BASE: /your-repo-name/ }` to the *Build* step in `deploy.yml`.

## Quality notes

- Respects `prefers-reduced-motion` (all Motion animations are disabled via `MotionConfig reducedMotion="user"`).
- Keyboard accessible with visible focus rings and a skip link; external links use `rel="noopener noreferrer"`.
- Tailwind CSS, Motion's lightweight `LazyMotion` build and inlined icon paths keep the bundle small.
