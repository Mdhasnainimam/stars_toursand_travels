# Stars Tours & Travels — Website Source

A complete, self-contained single-page website for **Stars Tours & Travels, Bangalore**.
Works fully offline (no CDN dependencies) once the ZIP is extracted.

---

## 📁 Folder Structure

```
stars-tours-travels/
├── index.html                  ← Main HTML file (open this in browser)
├── css/
│   ├── styles.css              ← All custom styling
│   ├── fonts.css               ← Google Fonts (local)
│   └── fontawesome.min.css     ← Font Awesome 6.5.1 icons
├── js/
│   └── script.js               ← All interactive logic
├── fonts/                      ← Google Font files (woff2)
│   ├── cormorant-garamond-*.woff2
│   └── plus-jakarta-sans-*.woff2
├── webfonts/                   ← Font Awesome icon files
│   ├── fa-solid-900.woff2 / .ttf
│   ├── fa-regular-400.woff2 / .ttf
│   ├── fa-brands-400.woff2 / .ttf
│   └── fa-v4compatibility.woff2 / .ttf
├── images/
│   ├── hero/                   ← 5 slideshow images
│   │   ├── slide-1-hampi-temple.jpg
│   │   ├── slide-2-mysore-palace.jpg
│   │   ├── slide-3-ooty-hills.jpg
│   │   ├── slide-4-goa-beach.jpg
│   │   └── slide-5-road-drive.jpg
│   ├── packages/               ← Popular destinations
│   │   ├── mysore-coorg.jpg
│   │   ├── ooty-hills.jpg
│   │   └── goa-beach.jpg
│   ├── hampi/                  ← Hampi Special section
│   │   ├── virupaksha-temple.jpg
│   │   ├── stone-chariot.jpg
│   │   └── hampi-ruins.jpg
│   └── about/                  ← Why-Us section
│       ├── drive.jpg
│       └── cab.jpg
└── README.md                   ← This file
```

---

## 🚀 How to Use

### Run Locally
1. Extract the ZIP.
2. Double-click `index.html` — it opens directly in any modern browser.
   *(No build step, no server, no dependencies. Works offline.)*

### Upload to Hosting (Hostinger / GoDaddy / Bluehost / Netlify / Vercel / GitHub Pages)
1. Upload **all files and folders** to your hosting account's `public_html` (or root) folder, preserving the folder structure.
2. Visit your domain — that's it.

> ⚠️ Google Maps iframe (in the Contact section) loads from `maps.google.com` — it needs internet to display the embedded map. Everything else (fonts, icons, images, JS, CSS) is fully local.

---

## ✏️ How to Edit

| What to change | File to edit |
|---|---|
| Phone number, email, address | `index.html` — search `+91 95917 44528` or `saddamhusenkrhusen@gmail.com` |
| Colors / theme | `css/styles.css` — top `:root { ... }` block has all colors |
| Slideshow images | Replace files in `images/hero/` (keep same filenames) |
| Hampi packages content / prices | `index.html` — search `Hampi Heritage Express` |
| Popular destinations / prices | `index.html` — search `Mysore & Coorg` |
| Testimonials | `index.html` — search `testi-card` |
| Google Maps location | `index.html` — search `&output=embed` and change the address |
| Booking WhatsApp number | `js/script.js` — search `919591744528` |

---

## 📞 Contact Details (Pre-configured)

- **Address:** Chikkabyarappa Building, ICICI ATM Near Alur Main Road, Makali, Bangalore, Karnataka — 562162
- **Mobile / Landline / WhatsApp:** +91 95917 44528
- **Email:** saddamhusenkrhusen@gmail.com

---

## 🎨 Theme Colors

| Variable | Color | Usage |
|---|---|---|
| `--g1` | `#FF6B4A` | Primary coral (buttons, accents) |
| `--g2` | `#FFB86B` | Lighter coral (highlights) |
| `--g3` | `#FF8550` | Deeper coral (gradients) |
| `--sapphire3` | `#138A7A` | Teal accent |
| `--dark` | `#0A1411` | Background |
| `--text` | `#F5EFE4` | Body text |

To change the entire theme, edit just the `:root { ... }` block in `css/styles.css`.

---

## 📸 Image Credits

- **Hampi photos** (Virupaksha temple, Stone Chariot, ruins) — Wikimedia Commons (CC-BY-SA)
- **Mysore Palace, Ooty hills, Goa beach, road drive** — Unsplash (free license)

Replace these with your own real photos for best results before going live.

---

## ✅ Features Included

- Modern hero with 5-image auto-rotating slideshow + progress dots
- Sticky navbar (Home / About / Services / Booking / Hampi Special) + mobile hamburger drawer
- Animated stats counter
- 6 service cards with Font Awesome icons
- 3 popular destination cards
- **Hampi Special** section with 3 detailed packages
- Why-Choose-Us / About section
- **Booking form** → opens pre-filled WhatsApp message
- Customer testimonials (3 cards)
- **Contact section with embedded Google Map**
- **Floating WhatsApp + Call buttons** (always visible, pulse animation)
- Scroll-reveal animations
- Particle canvas background
- Fully responsive (mobile, tablet, desktop)

---

© Stars Tours & Travels — Bangalore
