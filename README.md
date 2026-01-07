# Saniplus – Responsive Landing Page

A simple, clean, and responsive landing page inspired by a typical sanitary retailer homepage. It includes a header, hero carousel, category grid, promos, content teaser, and footer. The hero title, info, and buttons adjust based on screen size using **CSS breakpoints** and **fluid typography**.

## Features
- Fluid typography with `clamp()` for smooth scaling.
- Breakpoint-specific content variants via `.only-xs`, `.only-sm-md`, `.only-lg-xl`.
- Responsive CTA buttons (size/padding scales, stacks on mobile).
- Basic carousel with previous/next controls and reduced-motion respect.
- Accessible markup with roles/labels.

## Files
- `index.html` – main page
- `styles.css` – styles, including responsive improvements
- `main.js` – mobile menu + carousel logic
- `assets/logo.svg` – placeholder logo

## Getting Started
1. Open `index.html` in a browser.
2. Replace images and copy with your brand assets.
3. Tweak colors in `:root` of `styles.css`.

## Customizing Text Per Breakpoint
In the hero section, we provide multiple text variants for **mobile**, **tablet**, and **desktop** using spans:
```html
<h1 class="hero-title">
  <span class="only-xs">Korte kop</span>
  <span class="only-sm-md">Middel lange kop</span>
  <span class="only-lg-xl">Lange kop met meer details</span>
</h1>
```
Similar for paragraph and button labels. Only the matching variant displays per breakpoint.

## License
This template uses placeholder images from Unsplash via remote URLs for demo purposes. Replace them with your own images for production.
