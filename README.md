# Quote Studio Lab — Portfolio Website
### دليل الموقع — مختبر ستوديو اقتباس

This is the portfolio website of **Quote Studio Lab**, the fabrication branch of Quote Studio for Arts.
It is in Arabic (main language) and English.

- Live site: **https://quotestudiolab.com** (Arabic: `/ar/`, English: `/en/`)
- Every time a change is saved to GitHub, the site rebuilds itself and goes live in about 1–2 minutes.

You do **not** need to write code to add or change projects. You only add folders, photos and fill in a text form.

> **Automatic updates are set up.** The code lives at `github.com/ably1st/quote-studio-lab`.
> Netlify reads it with a *deploy key* (GitHub → repo **Settings → Deploy keys**), and a GitHub
> *webhook* (repo **Settings → Webhooks**, pointing at a Netlify build hook) starts a new build
> on every commit to `main`. Don't delete either of them, or the site will stop updating.

---

## المحتويات · Contents

1. [How the site is organised](#1-كيف-ينظم-الموقع--how-the-site-is-organised)
2. [Add a new project](#2-إضافة-مشروع-جديد--add-a-new-project)
3. [Photos: add, replace, reorder](#3-الصور--photos)
4. [Hide, feature or reorder a project](#4-الإخفاء-والإبراز-والترتيب--hide-feature-reorder)
5. [Change contact details and texts](#5-بيانات-التواصل-والنصوص--contact-details-and-texts)
6. [Swap in the real logo and the DAIN font](#6-الشعار-والخط--logo-and-font)
7. [Preview on your computer (optional)](#7-المعاينة-على-جهازك--preview-locally)
8. [If a deploy fails](#8-إذا-فشل-النشر--if-a-deploy-fails)
9. [Connect your own domain](#9-ربط-النطاق--connect-a-custom-domain)
10. [Joining the future main Quote Studio site](#10-الربط-مع-الموقع-الرئيسي--joining-the-main-site)
11. [Project template (copy & paste)](#11-قالب-المشروع--project-template)

---

## 1. كيف ينظم الموقع · How the site is organised

Every project is **one folder** inside `src/content/projects/`:

```
src/content/projects/
    backyard-cafe/          ← one project
        index.md            ← all the text (title, client, year …)
        cover.jpg           ← the main photo
        01.jpg              ← gallery photos, shown in this order
        02.jpg
        03.jpg
    umbrella-sculpture/
        …
    _template/              ← an empty project to copy (ignored by the site)
```

- The **folder name** becomes the web address: `backyard-cafe` → `/ar/work/backyard-cafe/`
- Use lowercase English letters, numbers and dashes only (`al-noor-cafe`, not `Al Noor Café`).

The categories (use the word on the left in `index.md`):

| In index.md   | Arabic               | English                    |
|---------------|----------------------|----------------------------|
| `decor`       | تنفيذ ديكورات         | Decor & Interior Execution |
| `furniture`   | الأثاث والمنتجات      | Furniture & Products       |
| `art`         | أعمال فنية            | Art Works                  |
| `sculpture`   | مجسمات               | Sculptures & Models        |
| `3d-printing` | طباعة ثلاثية الأبعاد  | 3D Printing                |
| `drawings`    | مخططات ورسومات هندسية | Plans & Technical Drawings |

A project can have more than one category.

**Furniture & Products** is for pieces the Lab designs (chairs, lamps…). Write `furniture` as the **first** category: the page then shows only Year, Materials, Dimensions and Edition / Availability, and its button is "Ask about this piece".

**Client logos** on the home page: put the files in `public/brand/clients/` (see the README there).

---

## 2. إضافة مشروع جديد · Add a new project

You can do all of this **in the browser on github.com**. No software needed.

1. Open the repository on GitHub and go to `src/content/projects/_template/index.md`.
2. Copy all of its text.
3. Go back to `src/content/projects/`, click **Add file → Create new file**.
4. In the name box type the new folder name followed by `/index.md`, for example
   `al-noor-cafe/index.md` (typing the `/` creates the folder).
5. Paste the template text and fill in the fields (see [section 11](#11-قالب-المشروع--project-template)).
6. Click **Commit changes**.
7. Open the new folder `al-noor-cafe/`, click **Add file → Upload files**, and drag in your photos:
   `cover.jpg`, `01.jpg`, `02.jpg` … Click **Commit changes**.
8. Wait 1–2 minutes. The project now appears on the Work page, in both languages.

> **On a computer with the files?** Copy the `_template` folder, rename the copy, edit `index.md`,
> put the photos in, then upload/push the folder. Same result.

**Rules that matter**

- The project **must** have a photo named `cover` (`cover.jpg`, `cover.png` or `cover.webp`).
- `title_ar`, `year` and `categories` are required. Everything else is optional.
- Leave an optional field empty if you don't have it. Empty fields are simply not shown.
- **One language per page.** The Arabic page shows only the `_ar` fields and the English page only the `_en`
  fields. If a field is empty in one language, it is simply hidden on that page. Only the title falls back to the
  other language, so always fill in both `title_ar` and `title_en`.
- Write the client in both languages: `client_ar` and `client_en`. The same goes for `dimensions_ar` and `dimensions_en`.
- Anything still marked `TODO` is hidden automatically.
- If you make a typo (for example `categories: - decr`), the site will **not** break. The new version simply
  won't publish, and the error message tells you which project and field to fix (see [section 8](#8-إذا-فشل-النشر--if-a-deploy-fails)).

---

## 3. الصور · Photos

**Just drop in the original photos.** The site automatically:
- resizes them for phones, tablets and large screens,
- converts them to the modern, light WebP format (with a JPEG backup for old browsers),
- loads them only when needed (lazy loading),
- uses the photo descriptions you write under `alt:` (without one, it uses the project title and a number).

You never need to resize or compress photos yourself.

| What | How |
|------|-----|
| **Main photo** | name it `cover.jpg`. It is used in the Work grid, the top of the project page and the share preview on WhatsApp/X/Instagram. |
| **Gallery photos** | name them `01.jpg`, `02.jpg`, `03.jpg` … They show in that order, full width, one under another. |
| **Add a photo** | upload it with the next number (e.g. `05.jpg`). |
| **Replace a photo** | upload a new file with the **same name**. GitHub asks to replace it, so say yes. |
| **Reorder photos** | the order follows the numbers, so give the photos new numbers. On github.com photos can't be renamed: delete the ones you want to move and upload them again with their new numbers. (On a computer, just rename the files.) |
| **Remove a photo** | open it on GitHub → **⋯ → Delete file**. |
| **Share preview** | optional: add `share.jpg` (1200 × 630) if the automatic crop of the cover looks wrong. |
| **Cover crop in the grid** | optional: `focus: "50% 20%"` in `index.md` keeps the upper part in view. |
| **Two photos side by side** | in `index.md` add `pairs:` with the two names, e.g. `- ["02", "03"]`. |

**Recommended photos**
- Format: JPG (PNG/WebP also work). **iPhone HEIC photos are not supported**, so export as JPG first
  (on iPhone: Settings → Camera → Formats → *Most Compatible*, or share/export as JPG).
- Size: the original is fine. At least **2000 px** on the long side looks sharp on large screens.
- Cover photo: **landscape (horizontal)** works best, because it is cropped to landscape in the Work grid.
- Gallery: mix of landscape and portrait is fine. Portrait photos look best **in pairs**.
- Keep files under about 20 MB each.

---

## 4. الإخفاء والإبراز والترتيب · Hide, feature, reorder

All of these are one line in the project's `index.md`:

| I want to… | Write |
|---|---|
| **Hide** a project (keep it, but not on the live site) | `draft: true` |
| Show it again | `draft: false` |
| Put it **first** in the lists | `order: 1` (then `order: 2` for the next, etc.) |
| Let the site sort it by year (newest first) | leave `order:` empty |

- The Work page opens on the photo grid; Index shows names only. A category with no projects is hidden until it has one. (`featured:` is not used.)
- **Take a project off the site but keep its files:** move its folder to `archive/projects/`, and add redirects for its old address in `public/_redirects`.
- **Delete a project completely:** delete its folder.

---

## 5. بيانات التواصل والنصوص · Contact details and texts

- **Email, WhatsApp, Instagram, map link, main-studio link:** edit `src/site.config.ts`.
  Every line marked `TODO` is a placeholder waiting for real information.
- **Home page (About the Lab) text:** `src/pages/[lang]/index.astro`, the two text blocks near the top (Arabic and English).
- **Menu words and labels** (e.g. "Selected Work"): `src/i18n.ts`.
  Items still marked `TODO` are hidden on the site until you fill them in.

### الفريق · Team page
Each person is one folder in `src/content/team/`, holding `index.md` (name, role, bio, links) and `photo.jpg`.
- **Add a person:** copy `src/content/team/_template`, rename the copy (e.g. `sara-ahmed`), fill it in, add `photo.jpg`.
  The photo is shown in black & white and resized automatically.
- **Hide a person** (e.g. until their photo is ready): `draft: true`. Fahad's folder is set up this way now.
- **Order:** `order: 1` shows first.

---

## 6. الشعار والخط · Logo and font

### Logo
The logo files are in `public/brand/`. They were redrawn as sharp vector (SVG) files from the logo image
(the "Quote Studio Lab" wordmark is DIN Alternate Bold, converted to shapes). To replace them with the
official files, upload new files with **exactly these names**:

| File | Used for |
|---|---|
| `logo-mark.svg` | the symbol only (frame + comma), top corner of every page |
| `logo.svg` | the full logo with "Quote Studio Lab", in the footer |
| `favicon.svg` | the browser-tab icon |
| `favicon-32.png` (32×32) and `apple-touch-icon.png` (180×180) | icons for older browsers and phones |

If a new file has a different shape (width ÷ height), update `headerRatio` / `footerRatio` in
`src/site.config.ts`. A PNG works too: upload it and change the file name in `src/site.config.ts`.

### Font (DAIN)
The site uses the studio font **PF DIN Text Arabic** (light, regular, medium) for both Arabic and English.
All fonts are defined in **one file**: `src/styles/fonts.css`, and the font files are in `src/styles/fonts/`.

To change the font:
1. Upload the new `.woff2` files into `src/styles/fonts/` (ask the font supplier for web files, or convert a
   `.ttf` at a font converter).
2. In `src/styles/fonts.css`, change the file names inside `url('./fonts/…')` (three weights: 300, 400, 500).

---

## 7. المعاينة على جهازك · Preview locally

*Optional. Only needed if you want to see changes before they go live.*

1. Install **Node.js** (version 22 or newer) from nodejs.org.
2. Download the project (on GitHub: **Code → Download ZIP**, or use GitHub Desktop).
3. Open a terminal in the project folder and run once:
   ```bash
   npm install
   ```
4. Start the preview:
   ```bash
   npm run dev
   ```
5. Open **http://localhost:4321/ar/** in your browser. Changes appear when you save a file.

To test the full production build (same as the live site):
```bash
npm run build
```

---

## 8. إذا فشل النشر · If a deploy fails

When a deploy fails, **the live site stays as it was**. Nothing breaks for visitors.

1. Open **app.netlify.com** → *quote-studio-lab* → **Deploys**.
2. Click the failed (red) deploy and scroll to the bottom of the log.
3. The most common messages:

| Message contains | Meaning | Fix |
|---|---|---|
| `projects → my-project data does not match` | A field in that project's `index.md` is wrong | The lines below it name the field, e.g. `categories.0: each category must be one of: decor, art, sculpture, 3d-printing, drawings` |
| `has no cover photo` | The folder has no `cover.jpg` | Upload a photo named `cover.jpg` |
| `year must be a 4-digit year` | e.g. `year: 25` | Write `year: 2025` |
| `Expected type "array"` | A list was written as one line | Lists need a dash on a new line: `categories:` then `  - decor` |
| Anything about `YAML` | A quote or colon problem in the text | Put text with `:` inside quotes: `summary_en: "Scope: design and build"` |

4. Fix the file on GitHub and commit. A new deploy starts automatically.

---

## 9. ربط النطاق · Connect a custom domain

Example: you own `quotestudio.sa` and want the Lab at `lab.quotestudio.sa`.

1. In Netlify: *quote-studio-lab* → **Domain management → Add a domain** → type `lab.quotestudio.sa` → **Verify / Add**.
2. Netlify shows a DNS record. At your domain provider (where you bought the domain), add:
   - Type **CNAME**, name **lab**, value **quote-studio-lab.netlify.app**
3. Wait from a few minutes up to 24 hours. Netlify then adds the free HTTPS certificate by itself.
4. In Netlify: **Site configuration → Environment variables → Add**:
   `SITE_URL` = `https://lab.quotestudio.sa`, then **Deploys → Trigger deploy**.
   (This makes the share previews and sitemap use the new address.)

To use the main domain itself (`quotestudio.sa`), Netlify shows the extra records to add. Follow its screen.

---

## 10. الربط مع الموقع الرئيسي · Joining the main site

The future main Quote Studio site (bookings, shop, workshops) is a separate project. The Lab site is ready for
either option:

**Option A: subdomain (simplest, recommended).** `lab.quotestudio.sa` → this site, `quotestudio.sa` → main
site. Follow [section 9](#9-ربط-النطاق--connect-a-custom-domain). The main site just links to the Lab.

**Option B: a section of the main site.** `quotestudio.sa/lab/…`
1. In this site's Netlify settings add the variable `BASE_PATH` = `/lab` (and `SITE_URL` = `https://quotestudio.sa`),
   then redeploy. All links, images and fonts automatically move under `/lab/`.
2. In the **main** site's Netlify config, add a rewrite so `/lab/*` is served from this site:
   ```toml
   [[redirects]]
     from = "/lab/*"
     to = "https://quote-studio-lab.netlify.app/lab/:splat"
     status = 200
   ```
Both sites stay separate and can be updated independently.

---

## 11. قالب المشروع · Project template

Copy this into a new `index.md` (it is also in `src/content/projects/_template/index.md`).
Everything after `#` is a note and is ignored.

```yaml
---
title_ar: "اسم المشروع"             # required
title_en: "Project name"             # optional — if empty, the Arabic title is shown

client_ar: "اسم العميل"              # optional
client_en: "Client name"            # optional
year: 2025                           # required — 4 digits (or TODO)

location_ar: "عنيزة"                  # optional
location_en: "Unaizah"               # optional

categories:                          # required — one or more of: decor, furniture, art, sculpture, 3d-printing, drawings
  - decor

area_ar:                             # optional — e.g. "نحو 800 متر مربع"
area_en:                             # optional — e.g. "Approx. 800 m²"
duration_ar:                         # optional
duration_en:
did_ar:                              # optional — "What we did"
did_en:

scope_ar: "تصميم + تصنيع + تركيب"     # optional
scope_en: "Design + fabrication + installation"

materials_ar: "خشب، معدن"            # optional
materials_en: "Wood, metal"          # optional
dimensions_ar: "3.2 × 1.8 م"           # optional
dimensions_en: "3.2 × 1.8 m"
edition_ar:                          # optional — furniture only: edition or availability
edition_en:

summary_ar: "وصف قصير من جملتين إلى أربع جمل."
summary_en: "A short description of 2–4 sentences."
meta_ar:                             # optional — text for Google (about 160 characters); empty = start of the summary
meta_en:

featured: false                      # not used
order:                               # optional number — 1 shows first
photo_credit:                        # optional
draft: false                         # true = hidden from the live site

making:                              # optional — workshop photos, grouped under "In the making"
  # - "05"
alt:                                 # optional — what each photo shows
  # "01": { en: "Lit sign above the bar", ar: "لوحة مضيئة فوق البار" }

pairs:                               # optional — photos shown side by side
  # - ["02", "03"]
---
```

**Longer text (optional):** anything you write *below* the last `---` line appears under the summary on the
project page, as normal paragraphs.

---

## For developers

- Framework: [Astro](https://astro.build) (static site, Content Collections, `astro:assets` image pipeline).
- Content schema: `src/content.config.ts`. Project loading & sorting: `src/lib/projects.ts`.
- Languages & UI strings: `src/i18n.ts`. Design tokens: `src/styles/global.css`. Fonts: `src/styles/fonts.css`.
- Deploy settings: `netlify.toml`. `SITE_URL` and `BASE_PATH` environment variables control the address/base path.
- `scripts/make-placeholders.mjs` regenerates the grey placeholder photos (only for starter content).
