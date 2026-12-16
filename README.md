# AJM Plumbing website

Static site: `index.html` + `assets/`. Open `index.html` in a browser or host on Netlify, Vercel, GitHub Pages, etc.

## Before going live
Search `index.html` for `[[` and replace every placeholder: phone, email, Facebook link, service area, hours, Gas Safe number, reviews and project towns.

**Logo:** the header uses a CSS version of the AJM wordmark. To use the real logo file instead, save it as `assets/logo.png` and swap the `.wordmark` span for an `<img>`.

- **Photos:** add images to `assets/photos/` and set `style="background-image:url('assets/photos/…')"` on each `.tile__img`.
- **Quote form:** set the form `action` to a Formspree / Netlify Forms endpoint.
