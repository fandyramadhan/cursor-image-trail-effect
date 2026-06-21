# CODESIGN — Cursor Image Trail Landing

Landing **hero section** bertema hijau cerah dengan headline kursif raksasa **"One System. Many Powerful Products."**, _background shape_ ber-efek **path-trim draw**, **intro choreography** berurutan, dan **cursor image trail** yang mengikuti pergerakan mouse. Dibangun dengan Next.js, Tailwind CSS, dan Framer Motion.

![Preview CODESIGN cursor image trail landing](assets/hero-imagetrail.webp)

## ✨ Fitur

- **Cursor image trail** — saat mouse digerakkan, gambar muncul beruntun sepanjang jalur kursor lalu memudar (Framer Motion + `AnimatePresence`). Memakai 8 gambar Unsplash bernuansa terang, rasio 16:9, _border radius_ 14px, dan ber-_z-index_ di bawah konten utama.
- **Background shape path-trim** — ribbon hijau pada latar di-_draw_ memakai `motion.path` (`pathLength` 0 → 1) selama 1.5s.
- **Intro choreography** — komponen muncul berurutan:
  1. Background kosong
  2. Shape-bg ter-_draw_ (path trim, 1.5s)
  3. Navbar slide-in dari atas ke bawah
  4. Headline slide-in dari bawah ke atas
  5. Bersamaan: ikon _broadcast_ (atas→bawah), kartu **10,000+** (kiri→kanan), tombol _circle_ (kanan→kiri)
- **Rotating circle button** — teks `Access Ecosystem` mengelilingi tombol dan berputar terus-menerus (SVG `textPath` + animasi CSS `spin-slow`); ikon panah memakai _font icon_.
- **Stats card** — kartu kaca (_background blur_ 20px, opacity 50%) dengan rotasi 8°.
- Memakai font Google: **Oleo Script** (headline) & **Nunito** (body/tombol), serta **Material Symbols** (ikon menu & panah).

## 🧰 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/) + **TypeScript**
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Framer Motion 12](https://www.framer.com/motion/) (intro choreography, path-trim, image trail)
- [Material Symbols](https://fonts.google.com/icons) (ikon)

## 🚀 Get Started

### Prasyarat

- **Node.js** versi 18.17 atau lebih baru
- **npm** (atau `pnpm` / `yarn`)

### 1. Clone repository

```bash
git clone <url-repository-ini>
cd cursor-image
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. _Note: jika port 3000 terpakai, Next.js otomatis pindah ke 3001._

### 4. Build untuk production

```bash
npm run build
npm run start
```

## 📜 Script yang Tersedia

| Perintah        | Keterangan                                  |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Menjalankan server development              |
| `npm run build` | Build aplikasi untuk production             |
| `npm run start` | Menjalankan hasil build production          |
| `npm run lint`  | Menjalankan linting (ESLint bawaan Next.js) |

## 📁 Struktur Proyek

```
.
├── app/
│   ├── globals.css        # Tailwind + setup font icon (Material Symbols)
│   ├── layout.tsx         # Root layout + load font (Oleo Script, Nunito)
│   ├── page.tsx           # Halaman utama: intro choreography (Framer Motion)
│   └── ImageTrail.tsx     # Komponen cursor image trail
├── assets/                # Sumber aset: hero-imagetrail.webp, shape-bg.svg, logo-codesign.svg
├── public/assets/         # Aset SVG yang di-serve Next.js: shape-bg.svg & logo-codesign.svg
└── tailwind.config.ts     # Warna, font, & keyframes animasi (spin-slow, draw)
```

## 🎨 Kustomisasi

- **Warna & font** — atur di [`tailwind.config.ts`](tailwind.config.ts) (`canvas: #BEF9A7`, `forest: #1F7000`; font `oleo` & `nunito`).
- **Timing intro** — sesuaikan objek konstanta `T` di [`app/page.tsx`](app/page.tsx) (`shapeDelay`, `nav`, `headline`, `trio`).
- **Gambar trail & perilaku** — ganti array `IMAGES` dan konstanta `WIDTH` / `DISTANCE` / `LIFETIME` di [`app/ImageTrail.tsx`](app/ImageTrail.tsx).
- **Aset shape & logo** — ganti file di [`public/assets/`](public/assets/).

## ☕ Traktir Kopi

Kalau project ini bermanfaat dan kamu mau mendukung, boleh banget traktir kopi Rp10.000 😄

**👉 [lynk.id/fandy.codesign](https://lynk.id/fandy.codesign/46kjr1d8oo85)**

Terima kasih banyak atas dukungannya! 🙏

## 🌐 Ikuti / Connect

Yuk follow & ngobrol soal desain dan coding:

- 📸 **Instagram** — [@fandy.codesign](https://instagram.com/fandy.codesign)
- 🎵 **TikTok** — [@fandy.codesign](https://tiktok.com/@fandy.codesign)
