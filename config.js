/**
 * ============================================================
 *  WEDDING CONFIG — Faris & Zain
 *  Semua data undangan dikonfigurasi di file ini.
 *  Ubah nilai di bawah ini tanpa menyentuh file lain.
 * ============================================================
 */

window.WEDDING = {
  couple: {
    groom: {
      name: 'Achmad Faris Zubaidi',
      fullName: 'Achmad Faris Zubaidi, A.Ma.PKB., S.Kom.',
      nickname: 'Zubed',
      photo: 'src/couple/faris.jpg',
      parents: '',
      instagram: '',
    },
    bride: {
      name: 'Arifah Zain',
      fullName: 'Arifah Zain, S.Pd.',
      nickname: 'Zain',
      photo: 'src/couple/zain.jpg',
      parents: '',
      instagram: '',
    },
  },

  // Tanggal utama (dipakai untuk hero & fallback countdown).
  // Format: 'YYYY-MM-DDTHH:mm:ss' — zona waktu WIB (UTC+7).
  weddingDate: '2026-01-31T13:00:00+07:00',
  weddingDateLabel: 'Sabtu, 31 Januari 2026',
  weddingDatePlace: 'Citeureup, Bogor',

  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      category: 'Akad Nikah',
      dateISO: '2025-12-27T13:30:00+07:00',
      dateLabel: 'Sabtu, 27 Desember 2025',
      timeLabel: '13.30 WIB',
      durationHours: 3,
      venue: 'Baitul Muttaqien of Sirrul Albab Foundation',
      address: '92JV+R2F, Jl. Kamboja, Jogomerto, Kec. Tanjunganom, Kabupaten Nganjuk, Jawa Timur 64482',
      mapsEmbed: 'https://www.google.com/maps?q=Baitul+Muttaqien+Sirrul+Albab+Nganjuk&output=embed',
      mapsLink: 'https://maps.google.com/?q=Baitul+Muttaqien+Sirrul+Albab+Nganjuk',
      description: 'Momen sakral pernikahan kami. Mohon doa restu dan kehadiran Bapak/Ibu/Saudara/i di prosesi akad nikah.',
      image: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSw2gZ1nHxY0dq8tzTFJWk74q6H-7HaxTnjnhT1_l_-Jk-Fmvts_0REoZoLhMuBI-J2Bh3ljjq6WhoOovTAa6mh4s4fUtAxqs5Iwk6DOxEv6MO95Td6oFn-52IgqqjYPL7xb2gwMaA=s1031-k-no',
    },
    {
      id: 'resepsi',
      title: 'Pencatatan KUA & Walimatul Ursy',
      category: 'Pencatatan KUA',
      dateISO: '2026-01-31T13:00:00+07:00',
      dateLabel: 'Sabtu, 31 Januari 2026',
      timeLabel: '13.00 WIB',
      durationHours: 5,
      venue: 'KUA Citeureup',
      address: 'Jl. RE Sulaeman No.36-37, Puspanegara, Kec. Citeureup, Kabupaten Bogor, Jawa Barat 16810',
      mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15857.162084802332!2d106.87385600909498!3d-6.484844837104644!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c049026dcfef%3A0x2f513710bf04ffa!2sKUA%20Citeureup!5e0!3m2!1sid!2sid!4v1768456347174!5m2!1sid!2sid',
      mapsLink: 'https://maps.app.goo.gl/1N13bscMHAhfWtvMA',
      description: 'Dengan penuh syukur dan cinta, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu di hari bahagia kami.',
      image: 'https://lh3.googleusercontent.com/geougc-cs/AMBA38sBPGkCEBw9Hc-OLxFdKvfd3J9vv1g-ZcTb6-Df6YHH34j19c2EHw5iB_lh2ETRHZYJ2Tj1OG_us_p2gvrqYWeU00CbAonE05tDPVEcybuy9Jz0u3i-EgYFSOgolqIAl4r9dss=s1024-v1',
    },
  ],

  // Amplop Digital — tambah/hapus rekening dengan mudah.
  gifts: [
    {
      id: 'bni',
      label: 'Bank BNI',
      holder: 'Achmad Faris Zubaidi',
      number: '1348542066',
      type: 'bank',
    },
    // Contoh rekening tambahan — hapus baris ini jika tidak dipakai:
    // {
    //   id: 'qris',
    //   label: 'QRIS / E-Wallet',
    //   holder: 'Achmad Faris Zubaidi',
    //   number: 'https://trakteer.id/hunty/tip/embed/modal',
    //   type: 'e-wallet',
    // },
  ],

  // Trakteer (dompet digital) — tombol overlay bawaan.
  trakteer: {
    enabled: true,
    overlayScript: 'https://edge-cdn.trakteer.id/js/trbtn-overlay.min.js?v=14-05-2025',
    initFn: "trbtnOverlay.init('Dompet Digital', '#2196F3', 'https://trakteer.id/hunty/tip/embed/modal', 'https://trakteer.id/images/mix/coffee.png', '40', 'inline')",
    link: 'https://trakteer.id/hunty/tip/embed/modal',
  },

  // Media: Prewedding & Live Streaming
  media: {
    youtube: {
      videoId: 'VIDEO_ID', // TODO: ganti dengan ID video YouTube asli
      channelUrl: 'https://www.youtube.com/@bot.hunting',
      channelName: '@bot.hunting',
    },
    tiktok: {
      embedUrl: 'https://www.tiktok.com/@bot.hunting',
      profileUrl: 'https://www.tiktok.com/@bot.hunting',
      handle: '@bot.hunting',
    },
  },

  // Lokasi utama (untuk section Lokasi)
  location: {
    venue: 'KUA Citeureup',
    address: 'Jl. RE Sulaeman No.36-37, Puspanegara, Kec. Citeureup, Kabupaten Bogor, Jawa Barat 16810',
    mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15857.162084802332!2d106.87385600909498!3d-6.484844837104644!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c049026dcfef%3A0x2f513710bf04ffa!2sKUA%20Citeureup!5e0!3m2!1sid!2sid!4v1768456347174!5m2!1sid!2sid',
    mapsLink: 'https://maps.app.goo.gl/1N13bscMHAhfWtvMA',
  },

  // RSVP & WhatsApp
  rsvp: {
    whatsappNumber: '6281290320438',
    defaultGuestName: 'Tamu Undangan',
  },

  // Musik latar — file lokal utama, fallback CDN bila file belum ada.
  // Taruh file mp3 di: src/audio/wedding-bgm.mp3
  music: {
    src: 'src/audio/wedding-bgm.mp3',
    fallbackSrc: 'https://cdn.glitch.global/acbb2462-e675-4bbe-9083-50441cd316fd/marry-you.mp3?v=1747743840176',
    volume: 0.45,
  },

  // Base URL untuk generator link undangan (?to=NAMA)
  // Diisi otomatis dari location.origin saat runtime; override jika perlu.
  baseUrl: '',

  // Galeri
  gallery: [
    'src/couple/faris.jpg',
    'src/couple/zain.jpg',
    'src/gallery/img1.jpg',
    'src/gallery/img2.jpg',
    'src/gallery/img3.jpg',
    'src/gallery/img4.jpg',
    'src/gallery/img5.jpg',
    'src/gallery/img6.jpg',
    'src/gallery/img7.jpg',
    'src/gallery/img8.jpg',
  ],

  // Foto prewedding pria & wanita — isi path di sini bila ingin
  // ditampilkan sebagai galeri tambahan atau section khusus.
  prewedding: {
    groom: [],   // contoh: ['src/prewedding/pp-pria-1.jpg', 'src/prewedding/pp-pria-2.jpg']
    bride: [],   // contoh: ['src/prewedding/pp-wanita-1.jpg', 'src/prewedding/pp-wanita-2.jpg']
  },

  galleryAltPrefix: 'Kenangan Faris & Zain',
  galleryMemoryQuote: 'Setiap foto adalah bab yang tidak ingin kami ulangi.',

  // Kutipan / ayat — blok warna kontras
  quote: {
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    reference: 'QS. Ar-Rum : 21',
    translation: 'Dan di antara tanda-tanda kebesaan-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
  },

  // Cerita singkat — timeline 3 milestone
  story: {
    kicker: 'Kisah yang Menghangatkan Hati',
    milestones: [
      {
        date: '27 Des 2025',
        tag: 'Pertemuan Pertama',
        title: 'Sebuah Takdir di Sudut Pondok',
        text: 'Tanpa persiapan mewah, kami dipertemukan dan langsung mengikat janji suci di hadapan keluarga. Kata "Sah" menjadi awal dari sebuah pengabdian.',
      },
      {
        date: 'Jan 2026',
        tag: 'Plot Twist Terbaik',
        title: 'Nama yang Terucap di Lisan',
        text: 'Perkenalan sesungguhnya baru dimulai setelah akad. Langkah pertama kami bukan ke pelaminan pesta, melainkan ke KUA — mencatatkan cinta di mata negara.',
      },
      {
        date: '31 Jan 2026',
        tag: 'Bab Terbaru',
        title: 'Pencatatan KUA & Walimatul Ursy',
        text: 'Dengan penuh syukur, kami mengundang anda untuk menjadi saksi hari bahagia yang akan menjadi cerita terbaik dalam hidup kami.',
      },
    ],
  },
};
