# Nguyen Minh Thang — Online CV

Live CV: **https://thangvn0987.github.io/**

## Features
- **TopCV-Inspired 2-Column Layout:** Asymmetric olive & deep forest sidebar (`#485f32` / `#2a3920`) with circular portrait avatar, skill progress bars, and clean right content column with icon badges.
- **Bilingual (EN / VI):** Defaults to English on load, with instant toggle to Vietnamese (`?lang=vi` URL synced automatically).
- **Light / Dark Mode:** Minimalist light surface by default with WCAG-compliant dark mode and zero reload flash.
- **Print-Ready Single-Page A4 PDF Export:** Click **Download PDF** to print or save a cleanly formatted 2-column A4 PDF with clickable GitHub links preserved.
- **Zero-CLS / SEO-Friendly Static Site:** Full default English content is pre-rendered in `index.html` with zero external runtime dependencies.

## Portrait Photo
A sample portrait photo (`avatar.jpg`) is included in the repository root. Replace `avatar.jpg` with your own square portrait photo and push to `main` to update it (if the file is missing, the CV automatically falls back to an `NT` monogram).

## Updating Content
All English and Vietnamese CV strings live in `CV_DATA` inside `script.js` (and default English markup is pre-rendered in `index.html`). Update both and push to `main` to publish changes via GitHub Pages.
