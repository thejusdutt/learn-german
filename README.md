# Klartext — Learn German from Scratch

A calm, clear **A1 beginner course** for real-life German. Every phrase is spoken
aloud (browser text-to-speech), so you learn by ear as well as by eye.

**Live:** https://germanforme.pages.dev

## What it covers

Seven short modules, in the order a real day unfolds:

1. **Greetings & Everyday Talk** — hello, please/thanks, how-are-you, introductions
2. **Numbers, Prices & Time** — 0–100, the units-first quirk, prices, telling time
3. **Trains & Announcements** — decode real Deutsche Bahn platform announcements
4. **At the Supermarket** — fruit, vegetables, weighing produce, deli counter, checkout, Pfand
5. **At the Hotel** — booking, check-in, room problems, check-out
6. **Café & Restaurant** — ordering, drinks, dietary needs, paying
7. **Directions & Emergencies** — asking the way, the 112 emergency call, pharmacy

~370 spoken phrases across cards, dialogues, and tips.

## How to run

Just open `index.html` in a browser (Chrome, Edge, or Safari). No server, no build,
no account. Turn your sound on and tap any 🔊 button.

## Features

- **Voice on every phrase** — click the speaker or the German text to hear it
- **Slow-audio mode** — header toggle, slows speech for tricky words
- **Playable dialogues** — "Play conversation" reads a whole exchange in turn
- **Light / dark** — follows your system, with a manual toggle
- **Progress** — mark modules as learned (saved on your device)
- **Filter** — search phrases inside any module, dialogue lines included
- **Section jump list** — the sidebar lists the open lesson's own sections
- **Back button works** — Back returns to the module list instead of leaving the site

The voice uses the browser's built-in `speechSynthesis` with a German (`de-DE`) voice.
If the browser has no German voice installed, a notice says so, because the phrases
would otherwise be read with an English accent.

Vocabulary sections (single nouns, like the fruit and vegetable lists) render as a
compact multi-column grid; sections of full sentences keep the wider phrase cards.

## Project layout

```
index.html        # the whole site — self-contained (inlined CSS, JS, and data)
content/*.js       # source lesson modules, one file per module (the schema)
build.js           # compiles content/*.js into index.html (between DATA markers)
public/index.html  # deploy copy (what Cloudflare Pages serves)
```

## Editing a lesson

1. Edit the relevant `content/<module>.js`. Each file pushes one lesson object:

   ```js
   window.GERMAN_LESSONS.push({
     id: "hotel", order: 5, emoji: "🏨",
     title: "At the Hotel", titleDe: "Im Hotel", level: "A1",
     blurb: "…",
     sections: [ { heading: "…", items: [ { de:"…", en:"…", say:"…", note:"" } ] } ],
     dialogue: { title: "…", lines: [ { who:"You", de:"…", en:"…" } ] },
     tips: [ "…" ]
   });
   ```

2. Recompile and refresh the deploy copy:

   ```
   node build.js
   cp index.html public/index.html
   ```

## Redeploy to Cloudflare Pages

```
wrangler pages deploy public --project-name germanforme --branch main
```
