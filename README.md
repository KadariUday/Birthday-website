# Birthday Gift Website — Personal Digital Keepsake

A luxury editorial, cinematic birthday surprise website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

All 13 photo slots and the background song are currently filled with tasteful custom placeholders (no stock photos). Replace them with your real photographs and chosen song in minutes.

---

## 1. Installation & Local Preview

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## 2. How to Add Your 13 Personal Photos

1. Open the folder `src/assets/photos/`.
2. Replace `photo1.jpg` through `photo13.jpg` with your own photographs keeping the exact filenames:
   - `photo1.jpg` — Hero portrait & opening gallery spotlight
   - `photo2.jpg` to `photo12.jpg` — Curated across the 13 Beautiful Memories gallery and Timeline
   - `photo13.jpg` — Closing memory frame & Final Birthday Surprise reveal
3. Supported formats: `.jpg`, `.jpeg`, `.png`, and `.webp` (Vite loads them automatically via `import.meta.glob` in `src/data/memories.js`).
4. **Tip:** Original image aspect ratios are preserved automatically across every frame (portrait, square, landscape, or panoramic). For fast loading, resize large photos to ~1600px on the longest edge.

---

## 3. How to Personalize Name, Captions & Letter

Open [`src/data/memories.js`](src/data/memories.js) and edit:
- `SITE_CONFIG.brotherName` — replace `"[BROTHER'S NAME]"` with your brother's name.
- `SITE_CONFIG.senderName` — replace `'Your Sibling'` with your name.
- `MEMORIES` — update the title, chapter, and heartfelt caption for each of the 13 photographs.
- `TIMELINE_ITEMS` — adjust the milestone messages if desired.
- `LETTER_PARAGRAPHS` — customize the letter text anytime.

Also update the page `<title>` inside [`index.html`](index.html) if you'd like his name in the browser tab.

---

## 4. How to Replace Background Music

1. Open the folder `src/assets/music/`.
2. Replace `birthday-song.mp3` with your chosen soft/emotional song (keep the filename `birthday-song.mp3`, or use any `.mp3`, `.wav`, `.m4a`, or `.ogg` file — it is auto-detected).
3. Music never autoplays before user interaction. It begins softly only after your brother clicks **"OPEN YOUR BIRTHDAY GIFT"**, and he can pause or replay it anytime using the floating button in the bottom-right corner.
4. If you prefer no music, simply delete the audio file from `src/assets/music/` — the website continues working smoothly without errors.

---

## 5. Deploy to Vercel

### Option A — Via GitHub (Recommended)
1. Push this project folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Your private birthday link will be ready in under a minute!

### Option B — Via Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts to deploy directly from your terminal.
