# RVR Builders Website

Professional React + Vite website for RVR Builders, redesigned in the style of the Carmel school website
(floating header, hero slideshow, wave edges, scroll-reveal animations, tilt cards, bento gallery,
dark spotlight bands, floating-CTA footer with watermark). RVR brand colours (ink, red, gold) are kept.

## Pages
- Home
- About
- Services
- Projects (with photo lightbox and video tours)
- Contact

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Production build

```bash
npm run build
```

## Where things are
- `src/data.js` - contact details, social links, services, projects, hero slides (edit content here)
- `src/styles.css` - whole design system; colours are variables at the top (`--red`, `--gold`, `--ink-900` ...)
- `src/components/` - Layout (header/footer), Preloader, MotionFX, PageHero, Lightbox, Quote popup, helpers
- `src/pages/` - Home, About, Services, Projects, Contact

## Contact details
Phone, email, address and WhatsApp number are centralized in the `CONTACT` object in `src/data.js`.
The quote popup and contact form both send the enquiry to WhatsApp.

## Project images / videos
Photos and 3D renders live in `src/assets/projects/`. Walkthrough videos are expected in `public/videos/`
(`elevation-walkthrough.mp4`, `home-walkthrough.mp4` and matching `-poster.jpg` files).
