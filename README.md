# 💍 Undangan Pernikahan — Faris & Zain

<div align="center">
  <img src="src/logo/tumnail.png" alt="Faris & Zain" width="600"/>
  <p><em>Digital wedding invitation — modern, elegant, mobile-first</em></p>
</div>

## ✨ Fitur

- **🎨 Desain Modern Luxury** — palet warm ivory/espresso/champagne gold, glassmorphism, grain texture, golden-dust particles, scroll progress bar, dan animasi reveal (blur-in) yang menghormati `prefers-reduced-motion`.
- **📱 Responsif Penuh** — sticky navbar di desktop, floating bottom navigation di mobile. Tanpa mode "Versi PC".
- **✉️ Sampul Undangan Dinamis** — sapa tamu personal via `?to=Nama+Tamu`, musik latar fade-in yang aman dari autoplay-block.
- **📅 Acara & Countdown** — status dinamis (*Akan Datang / Sedang Berlangsung / Telah Selesai*), countdown real-time, simpan ke Google Kalender atau download `.ics`.
- **🖼️ Galeri Lightbox** — grid masonry + preview fullscreen (panah, keyboard, swipe).
- **💌 Amplop Digital** — kartu rekening bergaya kartu kredit dengan tombol salin + toast, dukungan multi-rekening & dompet digital (Trakteer/QRIS).
- **📍 Lokasi** — embed Google Maps lazy-load + tombol arah.
- **🎥 Prewedding & Live Streaming** — facade YouTube (lazy) & embed TikTok `@bot.hunting`.
- **💬 RSVP & Buku Ucapan** — validasi form, kirim konfirmasi via WhatsApp, guestbook tersimpan lokal.
- **🔗 Link Undangan** — generator link personal `?to=` + bagikan via WhatsApp dalam 1 klik.

## 🗂️ Struktur Project

```
wedding-v1/
├── index.html          # Markup utama (semua section)
├── style.css           # Seluruh styling & animasi
├── app.js              # Interaktivitas (cover, musik, galeri, RSVP, dll)
├── config.js           # ★ SEMUA DATA UNDANGAN — edit file ini untuk kustomisasi
├── src/
│   ├── logo/               # logo.png (favicon & sampul) & tumnail.png
│   ├── couple/             # faris.jpg & zain.jpg (foto mempelai)
│   ├── gallery/            # img1..img8.jpg (galeri kenangan)
│   ├── prewedding/         # Foto PP pria & wanita (opsional, atur di config.js)
│   └── audio/wedding-bgm.mp3  # Musik latar (opsional, ada fallback CDN)
└── README.md / LICENSE.md
```

## ⚙️ Kustomisasi

Semua konten terpusat di **`config.js`** — nama mempelai, tanggal, acara, rekening, media sosial, galeri, dan musik. Cukup edit file itu tanpa menyentuh file lain.

Catatan:
- `media.youtube.videoId` masih placeholder `VIDEO_ID` — ganti dengan ID video YouTube asli.
- `music.src` mengarah ke `src/audio/wedding-bgm.mp3`; jika file belum ada, otomatis fallback ke URL CDN di `music.fallbackSrc`.
- `rsvp.whatsappNumber` untuk tujuan konfirmasi RSVP.

## 🚀 Deploy

Proyek ini adalah situs statis murni (HTML/CSS/JS tanpa build step) — langsung kompatibel dengan **Vercel**, GitHub Pages, Netlify, atau hosting statis lainnya.

```bash
# Preview lokal
npx serve .
# atau
python -m http.server 3000
```

## 🛠️ Teknologi

HTML5 · CSS3 · Vanilla JavaScript · Font Awesome · Google Fonts (Cormorant Garamond & Plus Jakarta Sans)

## 📄 Lisensi

MIT — lihat [LICENSE.md](LICENSE.md).
