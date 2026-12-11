# RT Real Estate & Establishment — Website

A static website built with HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step.

## Run it
Open `index.html` in any modern browser (double-click it). An internet connection is only needed for the Google Fonts (Marcellus, Manrope) and the embedded Google Map. The site falls back to system fonts if offline.

## Structure
```
RT-Real-Estate-Website/
├── index.html        all page content and SEO (meta, Open Graph, LocalBusiness JSON-LD)
├── css/style.css     all styling (tokens, layout, responsive rules)
├── js/script.js      sticky header, mobile menu, scroll reveal, active nav, contact form
├── images/           hero, about, 16 service and 6 project illustrations (SVG), favicon, og-image.png
└── README.md
```

## Contact details used
- Phone: 0313 2593688 (`tel:+923132593688`)
- WhatsApp: 923132593688, pre-filled with: "Hello RT Real Estate & Establishment, I am interested in your services. I would like to discuss my project."
- Linktree: https://linktr.ee/rtrealestate (opens in a new tab)
- Address: Suit 18, Ground Floor, Gulshan Trade Center, Block 5, Main Gulshan Chowrangi, Gulshan-e-Iqbal, Karachi

## Important: images
Real photography could not be sourced in the environment this site was built in, so every image is an original line-drawn architectural illustration in the brand gold on black. They are clearly labelled "Illustrative sample" in the Featured Projects section. To switch to real photos:
1. Save your photos in `images/` (JPG or WebP, about 1200 px wide, under 250 KB each).
2. In `index.html`, change the `src` of each `<img>` and keep or improve its `alt` text.
3. Use only photos you own or have licence to use. Replace the "Illustrative sample" badges (class `badge`) with real project names once you use photographs of your own completed work.

## Before going live
- Add your domain: set `<link rel="canonical">`, `og:url` and `"url"` in the JSON-LD, and make `og:image` an absolute URL (e.g. `https://yourdomain.com/images/og-image.png`).
- Social links: only Linktree, WhatsApp and phone are linked, because no other social profile addresses were provided. Add Facebook or Instagram icons in the footer `.social` block when you have the URLs.
- Contact form: it has no server. It checks the fields and opens WhatsApp with the message ready to send.
- Create or claim your Google Business Profile for Gulshan Trade Center to strengthen local Karachi search results.
- Counters were left out on purpose. Add them only when you have genuine figures.
