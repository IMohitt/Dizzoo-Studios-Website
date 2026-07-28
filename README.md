# Dizzoo Studios website

React + Vite foundation for the Dizzoo Studios website.

## Local development

```bash
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Netlify

Import this repository in Netlify. The included configuration uses `npm run build` and publishes `dist`. The SPA redirect is already configured in `public/_redirects`.

Connect `dizzoo.com` in Netlify Domain Management, then use the DNS records Netlify provides at Hostinger. Enable Netlify-managed HTTPS after DNS propagation.

## Content updates

- Company and contact details: `src/data/siteConfig.js`
- Games and store URLs: `src/data/games.js`
- Roles: `src/data/jobs.js`
- Social URLs: `src/data/socialLinks.js`
- Support FAQs: `src/data/faqs.js`
- Privacy policy framework: `src/data/privacyPolicy.js`

All URLs marked `null` are intentional placeholders and are not rendered as fake links.

Replace the placeholder AdMob publisher ID in `public/app-ads.txt` before deployment. Netlify copies this file to `/app-ads.txt` at the site root.

Game artwork should eventually include one square icon and at least three landscape screenshots per title. Prefer WebP or AVIF with descriptive filenames under `src/assets/images/games/`.

## Netlify Forms

The project includes three forms:

- `career-application`
- `contact`
- `game-support`

Matching static definitions live in `public/forms.html` so Netlify can detect the forms at build time, while the React pages submit through the shared `src/utils/submitNetlifyForm.js` helper.

Test successful submissions on a deployed Netlify preview. The local Vite server cannot process Netlify Forms, so a local submission will intentionally show the error state.

Before launch, replace every privacy-policy prompt with verified practices for the website and each released game, set the publication date, and obtain appropriate legal review.
