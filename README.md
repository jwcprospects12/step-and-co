# Step & Co: stepandcoltd.com

Static website for Step & Co Ltd, builders and roofers in Bromley. Hosted on GitHub Pages (custom domain in `CNAME`).

## Repo layout

| Path | What it is |
|---|---|
| `index.html`, `404.html`, `thank-you.html` | Home page, 404 page and the contact-form thank-you page |
| `construction/` `refurbishment/` `building/` `roofing/` | The four service sections. Each has its own `index.html` plus one folder per sub-service |
| `areas/` | Local area pages (Bromley, Orpington, Chislehurst, Sidcup, Beckenham, Eltham, Dartford, Sevenoaks) |
| `services/` `reviews/` `projects/` `about/` `contact/` | Overview, reviews, photo gallery, about and contact pages |
| `privacy-policy/` `cookie-policy/` | Policies |
| `assets/` | `style.css`, `main.js`, `fonts/` (self-hosted), `img/` (WebP photos and logo), favicons |
| `*.html` in the root (e.g. `Services.html`) | Redirect stubs for the old URLs. Safe to delete once Google has picked up the new pages |
| `sitemap.xml`, `robots.txt`, `CNAME` | Search and domain files |
| `_src/` | **Source.** Content, templates, reviews data and original photos. Not published (underscore folders are skipped by Pages) |

## Editing the site

Everything in the published folders is generated. Do not edit those files by hand. Edit `_src/` and rebuild:

    cd _src
    npm install      # first time only
    npm run build    # regenerates the whole site into the repo root

- `_src/content.mjs`: phone, email, GTM id, form endpoint, services, areas and FAQs
- `_src/data/reviews.json`: all Checkatrade reviews, word for word
- `_src/photos/`: original photos. The build makes the sized WebP versions in `assets/img/`
- `_src/build.mjs`: page templates, schema markup and sitemap
- `_src/assets/`: CSS and JS source (copied to `assets/`)

### Adding a photo
Drop the PNG or JPG in `_src/photos/`, add an entry (with alt text and caption) to `PHOTOS` in `_src/build.mjs`, and add its name to `GALLERY` or `PAGE_PHOTO`. Run the build.

### Adding a review
Add it to `_src/data/reviews.json` (newest first is not required) and rebuild. Update the counts in `_src/content.mjs` FAQ text if the totals change.

## Things to confirm with the client
- Company number, opening hours (both left blank on purpose)
- Whether "PML Construction" in older reviews is a former trading name (`pmlNote` in `content.mjs`)
- FMB membership claim (Checkatrade lists it as self-certified)
- Job details for the project photos (captions only describe what is visible)
