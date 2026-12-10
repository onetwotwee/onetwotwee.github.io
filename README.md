# Twee Mac | Portfolio V1

A pastel whimsical static portfolio, designed to deploy on GitHub Pages with no build step or paid service. This is a public preview, not a finished job-application portfolio.

## Upload to GitHub Pages

1. Extract the ZIP file on your computer.
2. Open https://github.com/onetwotwee/onetwotwee.github.io and select **Code → Add file → Upload files**.
3. Open the extracted `portfolio-v1` folder and upload its **contents**, not the parent folder. `index.html` must be at the repository root, next to `style.css` and `script.js`. Keep the `assets` and `projects` directories intact.
4. If the repository already has a README, you may replace it with this one or omit this README from the upload. The `.nojekyll` file is optional for this site.
5. Commit changes to `main`. Under Settings → Pages, confirm `Deploy from a branch` → `main` → `/ (root)`. Check the Actions tab or Pages settings for deployment status.
6. Visit https://onetwotwee.github.io when GitHub reports the deployment is complete.

## Preview locally

Open `index.html` in your browser after extracting. No install is required. Google Fonts (Fredoka, Nunito and Patrick Hand) load over the internet; fallback fonts work without a connection.

## What's included

- Complete seven-section homepage with original SVG illustrations, responsive layout and accessible controls.
- Scroll-triggered watering can, root growth, fossil reveal, toolkit unfurl and crystal cave glow.
- Earthworm with rotating puns and clickable gems with animated collection, chest, count, completion reward and reset.
- Functional links to starter Work, About, Resume and four individual case-study pages. These are previews, not finalized case studies.
- No external JavaScript, build system, tracking, contact form, or backend.

## Before sharing with employers

- Replace `assets/portrait-placeholder.svg` with the many-hats photo. Update its `src`, dimensions and alt text in `index.html` and `about.html`; a transparent PNG or WebP works well against the sun/sky. The current placeholder contains a sun; retain or recreate the sun when swapping it.
- Replace the four project screenshot placeholders with actual approved screenshots. Update image paths on the homepage, Work page and case study pages. Don't include confidential information.
- Verify metrics (219K+, 33.5%, 124K+, 2M+) and reporting periods, individual versus team attribution, resume dates, tools, and case-study claims. Remove the placeholder metrics note once verified.
- Complete the Work, About, Resume and project pages. Add a downloadable resume if desired.
- Replace placeholder contact buttons in `index.html` with your actual email and LinkedIn links (only information you want public).
- Remove `<meta name="robots" content="noindex,nofollow">` from each HTML file when ready for search indexing. This tag is not a privacy or access-control mechanism. GitHub Pages is public, even in preview.

## Files

- `index.html`: homepage
- `style.css`: shared design system, responsive layout and animation
- `script.js`: interactions
- `work.html`, `about.html`, `resume.html`: starter pages
- `projects/`: four starter case study pages
- `assets/`: placeholder SVGs and favicon

All links are relative, so the site also works from a local folder or a different GitHub Pages repository path.
