# Griha Design & Construction — Website

Single-page site built with React, Vite and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev          # development
npm run build        # production build → dist/
```

## Adding projects (file-system database)

```
src/projects/
  commercial/  modern/  mixed-residential/  classical/  interior-design/
src/ongoing/                      ← the "Ongoing Projects" section
```

**One photo = one project:** drop `karanjit-complex.jpg` into a category folder.
**Several photos = one project:** make a sub-folder and put the photos inside, e.g.
`src/projects/interior-design/luxury-residence-interior/01-living.jpg, 02-bar.jpg …`
(the first photo by name is the cover; the card shows a photo count; clicking opens them all).

Then run `npm run images` (converts .jpg/.png to optimised .webp at any depth, and removes the originals —
keep your own backups). Done — no code to edit. The file / folder name becomes the title
(`luxury-residence-interior` → "Luxury Residence Interior"). Prefix with numbers to control order.

- **Selected Work** and **Ongoing Projects** both show 3 cards on desktop, 2 on tablet, 1 on mobile; extra projects slide.
- **Ongoing Projects:** until you add your own to `src/ongoing/`, it shows the three ongoing sites from the old website (hotlinked).
  As soon as `src/ongoing/` has any image, only your files are used.
- New category? Create a folder; add a label/blurb in `CATEGORY_META` in `src/lib/projects.js` (optional).

## Contact form

Sent through [Web3Forms](https://web3forms.com). The access key is in `src/components/Contact.jsx` (keys are public by design —
they can only send mail to the address the key was created for; check that address in your Web3Forms dashboard, it must be
**grihadesign.info@gmail.com**). To use a different key without editing code, set `VITE_WEB3FORMS_KEY` (Vercel → Settings →
Environment Variables) and redeploy.

After a successful send the visitor sees a confirmation page (`/thank-you`) and is returned to the homepage after 8 seconds.
If sending fails, they see an error with the phone numbers and email.

## Reviews (Shapo)

The Reviews section embeds your Shapo widget (`SHAPO_WIDGET_ID` in `src/data.js`). Layout, colours, fonts and which
reviews to show are set in your Shapo dashboard. If the widget can't load within 25 seconds (blocked, offline), the site shows the
built-in review cards from `TESTIMONIALS` instead, and switches back to Shapo if it loads late.

Debugging on the live site: in the browser console run `document.cookie="shapo_debug=1"`, reload, and Shapo prints `[SHAPO]` logs.
The widget itself lives at `https://app.shapo.io/widgets/<SHAPO_WIDGET_ID>` — if that page is empty or shows an error when opened
directly, the problem is in the Shapo dashboard (widget unpublished, no reviews imported, or domain not allowed).

## Deploying

- **Vercel / Netlify:** `vercel.json` and `netlify.toml` are included (single-page-app rewrites set up).
- **cPanel / shared hosting:** run `npm run build`, upload the *contents* of `dist/` to `public_html`, and add an
  `.htaccess` so refreshing `/work/classical` doesn't 404:

  ```
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
  ```

## Brand

All colours come from the logo: blue `#243F99`, orange `#DF7E31`, plus shades/tints of the blue.
Tokens live at the top of `src/index.css`.
