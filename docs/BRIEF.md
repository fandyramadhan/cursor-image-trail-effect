# CODESIGN — Landing Page Brief

## 1. Ringkasan
**CODESIGN** adalah ekosistem tools untuk kreator & tim kreatif: satu akun, satu sistem, banyak produk yang saling terhubung.
Landing page bertugas meyakinkan pengunjung bahwa memakai seluruh ekosistem lebih efisien daripada menyambung banyak tools terpisah, lalu mengarahkan mereka ke **"Access Ecosystem"** (daftar / coba gratis).

## 2. Target audiens
- Freelancer desainer, ilustrator, content creator (solo, 1–3 orang).
- Tim kreatif kecil–menengah / studio (4–30 orang).
- Karakter: visual-minded, peka estetika, benci tool yang ribet.

## 3. Produk dalam ekosistem
| Produk | Fungsi | Warna aksen | Ikon (Material Symbols) |
|---|---|---|---|
| **CoDesign Canvas** | Bikin aset visual, mockup, sosial media | Hijau `#90F569` | `brush` |
| **CoDesign Docs** | Brief, notes, moodboard dokumen | Kuning `#FFE45C` | `description` |
| **CoDesign Board** | Task & project tracker visual | Lilac `#C9B6FF` | `view_kanban` |
| **CoDesign Share** | Portfolio & link-in-bio, kirim ke klien | Peach `#FFB38A` | `share` |

## 4. Pesan utama
1. **One System** — satu akun, satu library aset, satu tagihan.
2. **Many Powerful Products** — tiap produk tetap kuat berdiri sendiri.
3. **Built for creators** — dibuat untuk alur kerja kreatif, bukan korporat.

Nada bahasa: santai, percaya diri, singkat. Bahasa Inggris (konsisten dengan hero).

## 5. Struktur halaman
1. **Hero** *(sudah ada)* — headline kursif, ribbon path-trim, image trail.
2. **Logo marquee** — "Trusted by creative teams at…" + baris logo bergerak tanpa henti.
3. **Products** — grid 4 kartu produk; tiap kartu berwarna aksen sendiri, memakai ribbon shape, ikon, deskripsi singkat, hover lift.
4. **How it connects** — diagram: 4 produk mengelilingi inti CODESIGN, garis penghubung ter-*draw* (path-trim) saat discroll.
5. **Stats / Features** — 3 angka besar (count-up) + list fitur.
6. **Testimonials** — kartu kaca miring (seperti kartu 10,000+), foto Unsplash.
7. **Pricing** — 3 tier: Solo, Studio (highlight, hijau tua), Team.
8. **CTA akhir** — headline kursif besar + tombol putar "Access Ecosystem".
9. **Footer** — logo, link, sosial.

## 6. Arahan visual
- **Warna**: canvas `#BEF9A7`, ribbon `#90F569`, forest `#1F7000`, ink `#0A0A0A`, white; aksen per produk (lihat tabel).
- **Tipografi**: Oleo Script bold (headline, kata penekanan), Nunito 400–800 (body, UI).
- **Shape**: ribbon tebal bergelombang (stroke ±260px seperti hero), busur "broadcast", blob lingkaran, bintang/sparkle 4 sudut.
- **Komponen**: radius besar (24–40px), pill button, kartu kaca (blur 20px, white/50), sedikit rotasi (±4–8°) untuk elemen dekoratif.
- **Spacing**: section padding vertikal 120–160px desktop, max-width 1400px seperti hero.
- Clean: banyak ruang kosong, maksimal 1 elemen dekoratif besar per section.

## 7. Arahan animasi (satu bahasa dengan hero)
- Easing utama `cubic-bezier(0.22, 1, 0.36, 1)`, durasi 0.55–0.6s.
- **Scroll reveal**: elemen slide dari arah yang bervariasi (atas/bawah/kiri/kanan) + fade, dipicu `whileInView` sekali.
- **Path-trim**: ribbon/garis di tiap section ter-*draw* (`pathLength` 0 → 1, 1.5s) saat masuk viewport.
- **Stagger**: kartu muncul berurutan (delay 0.1s).
- **Loop halus**: teks putar `spin-slow`, marquee logo, sparkle berdenyut.
- **Hover**: scale 1.05 / lift −6px, durasi 0.25s.
- Hormati `prefers-reduced-motion`.

## 8. Aset
- Foto: Unsplash (lisensi Unsplash, bebas komersial).
- Avatar testimoni: Unsplash portrait.
- SVG shape & logo dummy: dibuat custom (inline SVG).
- Ikon: Material Symbols.

## 9. Kriteria sukses
- Terlihat satu sistem dengan hero (warna, font, shape, gerak).
- Responsif mobile → desktop.
- Lighthouse performance ≥ 85, tidak ada layout shift dari animasi.

## 10. Referensi (hasil scanning Dribbble & Pinterest, Des 2026)
| Sumber | Yang diambil |
|---|---|
| Dribbble — SlabPixel "ParentNest" | Baris stats dengan ikon kotak berwarna, strip marquee dengan pemisah bintang, footer gelap dengan teks besar |
| Dribbble — Instaquirk "Crumb Club", Peno Lab "Cookie Bliss" | Ribbon/outline bergelombang di belakang konten, stiker dekoratif berputar |
| Pinterest — "bento product cards" (kartu pastel per kategori) | Grid produk bento ukuran beda-beda, satu warna pastel per produk, mock UI kecil di dalam kartu |
| Pinterest — "Just Add Light", "Des projets plus grands" | Section hijau tua sebagai kontras, kartu putih radius besar, angka stats tebal |

Penerapan: semua referensi diterjemahkan ke palet & font CODESIGN (bukan disalin), dengan ribbon path-trim hero sebagai benang merah tiap section.
