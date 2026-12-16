# M. Bilal & Sana Nazeer — Mehraab Wedding Invitation

A standalone React + Vite digital wedding invitation inspired by the **Mehraab** silk-tassel gatefold design, featuring **Rasm-e-Hina (Mehndi)**, **Barat**, and **Walima** ceremonies in Lahore (January 2027).

## Features
- **Interactive Silk-Tassel Gatefold**: Pull or tap the golden silk tassel to untie the cord and swing open the embossed cream gatefold doors onto the sunlit Mughal marble arch.
- **All 3 Ceremonies Included**: Rasm-e-Hina (1 Jan 2027), Barat Ceremony (2 Jan 2027), and Walima Ceremony (3 Jan 2027) with Google Maps directions and `.ics` calendar downloads.
- **One Card, A Link for Every Guest List**:
  - `/` — All events (Mehndi + Barat + Walima)
  - `/?events=mehndi,barat` (or `/mehndi-barat`) — Rasm-e-Hina & Barat only
  - `/?events=walima` (or `/walima`) — Walima only
  - `/?events=barat,walima` (or `/barat-walima`) — Barat & Walima only
- **Custom Wedding Music**: Built-in gentle ambient melody out of the box, or drop your own MP3 (e.g. *Ranjha*) at `public/music.mp3` and it will automatically play that instead.
- **Easy Edits**: All names, dates, timings, venues, and optional WhatsApp RSVP number live in [`src/data/wedding.js`](src/data/wedding.js).

## Local Development
```bash
npm install
npm run dev
```

## Deploy to GitHub & Vercel
1. Push this repository to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/bilal-sana-wedding.git
   git branch -M main
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repo, and click **Deploy** (Vite + `vercel.json` SPA routing are already configured).
