# ⚔️ Game of Thrones — A Song of Ice & Fire

> A cinematic, interactive fan tribute to **Game of Thrones**, built with nothing but vanilla HTML, CSS, and JavaScript.

A single-page experience that sweeps from a full-bleed Iron Throne hero, through the words of the Great Houses, a gallery of the realm's most memorable characters, and the legend of the throne itself — with a custom particle engine, a Fire ⇄ Ice theme switch, scroll-reveal animations, 3D tilt cards, and a parallax-driven quote reel.

---

## 🪶 Just for fun — please read

**This is a personal, non-commercial fan project made purely for fun and for practising front-end design and animation.**

- It is **not affiliated with, endorsed by, or connected to** HBO, Warner Bros., George R. R. Martin, or any official *Game of Thrones* / *A Song of Ice and Fire* rights-holder.
- *Game of Thrones*, all character names, house sigils, quotes, and imagery are the property of their respective owners. They are used here only as a **fan tribute** for non-commercial, educational, and portfolio purposes.
- No money is made from this project, and no ownership of the source material is claimed.

If you're a rights-holder and would like something changed or removed, just open an issue. 🙂

---

## ✨ Features

- **Cinematic hero** — full-bleed throne room with a dominant "A Song of Ice & Fire" headline and animated title reveal.
- **Fire ⇄ Ice theme toggle** — recolours the whole palette *and* swaps the canvas particles between rising embers and falling snow.
- **The Words That Bind Them** — a banner of all nine house sigils and mottos.
- **The Great Houses** — interactive banner cards (Stark, Lannister, Targaryen, and more) with 3D tilt and a lore modal for each.
- **Those Who Play** — a 12-strong cast gallery (Jon Snow, Jaime, Brienne, the Hound, Jorah, Bronn, Varys, Littlefinger, Barristan, Arthur Dayne, Davos, Duncan) with duotone portraits that bloom to colour and reveal a quote + bio on hover.
- **The Iron Throne** — the colossal book-accurate throne paired with a typographic poster, plus count-up stats.
- **Quote reel** — rotating iconic lines over a parallax backdrop.
- **The Seven Kingdoms** — tilt cards for the regions of Westeros.
- Custom magnetic cursor, scroll progress, marquee, grain texture, and reduced-motion support.

## 🛠️ Tech

- **Zero dependencies** — hand-written HTML, CSS, and JavaScript.
- Canvas particle system, `IntersectionObserver` scroll reveals, and CSS custom properties for theming.
- Fully responsive, with a `prefers-reduced-motion` fallback.

## 🚀 Run it locally

Just open `index.html` in a browser — or serve the folder:

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000
```

## 📁 Structure

```
.
├── index.html          # the page
├── css/style.css       # cinematic, themeable styling
├── js/main.js          # particle engine + interactions
└── assets/
    ├── houses/         # house banners
    └── characters/     # cast portraits
```

---

*Valar Morghulis.* Built with banners, blades & embers. 🔥❄️
