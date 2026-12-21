/* ============================================================
   Wedding Invitation — Faris & Zain
   Interactivity: cover, musik, countdown, kalender, galeri,
   amplop digital, RSVP & link undangan.
   ============================================================ */

(function () {
  'use strict';

  const reduceMotion = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || false;
  const cfg = window.WEDDING;

  // Guard: jika config gagal dimuat, minimal cover tetap bisa ditutup
  // agar halaman tidak macet.
  if (!cfg) {
    const fallbackBtn = document.getElementById('open-invitation-btn');
    const fallbackCover = document.getElementById('cover');
    if (fallbackBtn && fallbackCover) {
      fallbackBtn.addEventListener('click', () => {
        fallbackCover.classList.add('is-hidden');
        document.body.style.overflow = '';
      });
    } else {
      document.body.style.overflow = '';
    }
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Helpers ---------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function toGCalDate(iso) {
    // '2026-01-31T13:00:00+07:00' -> '20260131T060000Z'
    const d = new Date(iso);
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z'
    );
  }

  function googleCalendarUrl(ev) {
    const start = new Date(ev.dateISO);
    const end = new Date(start.getTime() + (ev.durationHours || 3) * 3600 * 1000);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `Pernikahan Faris & Zain — ${ev.title}`,
      dates: `${toGCalDate(ev.dateISO)}/${toGCalDate(end.toISOString())}`,
      details: `${ev.description}\n\n${ev.venue}\n${ev.address}`,
      location: `${ev.venue}, ${ev.address}`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function icsFile(ev) {
    const stamp = (d) =>
      d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z';
    const start = new Date(ev.dateISO);
    const end = new Date(start.getTime() + (ev.durationHours || 3) * 3600 * 1000);
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Faris & Zain//ID',
      'BEGIN:VEVENT',
      `UID:${ev.id}-${start.getTime()}@wedding`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:Pernikahan Faris & Zain — ${ev.title}`,
      `DESCRIPTION:${ev.description}\\n${ev.venue}, ${ev.address}`,
      `LOCATION:${ev.venue}, ${ev.address}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ];
    return lines.join('\r\n');
  }

  function downloadIcs(ev) {
    const blob = new Blob([icsFile(ev)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `acara-${ev.id}-faris-zain.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  /* ---------- Toast ---------- */

  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
  }

  /* ---------- Guest name ---------- */

  function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    let name = params.get('to');
    if (name) {
      name = name.replace(/\+/g, ' ').trim();
    }
    return name || cfg.rsvp.defaultGuestName;
  }

  const guestName = getGuestName();
  $('#guest-name').textContent = guestName;

  /* ---------- Cover & music ---------- */

  const cover = $('#cover');
  const audio = $('#bg-music');
  const musicBtn = $('#music-toggle');
  const musicIcon = $('#music-icon');
  const vinylDisc = $('#vinyl-disc');
  let musicStarted = false;
  let fallbackTried = false;

  function setMusicUI(playing) {
    musicIcon.className = playing ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    if (vinylDisc) vinylDisc.classList.toggle('is-playing', playing);
    musicBtn.classList.toggle('is-playing', playing);
  }

  function fadeInAudio() {
    const target = cfg.music.volume;
    const steps = 28;
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      audio.volume = Math.min(target, (target * i) / steps);
      if (i >= steps) clearInterval(t);
    }, 50);
  }

  // Fallback ke CDN bila file musik lokal belum tersedia.
  audio.addEventListener('error', () => {
    if (!fallbackTried && cfg.music.fallbackSrc) {
      fallbackTried = true;
      audio.src = cfg.music.fallbackSrc;
      // Coba putar ulang dari fallback bila user sudah menekan play.
      const p = audio.play();
      if (p && p.then) p.then(() => { setMusicUI(true); fadeInAudio(); }).catch(() => {});
    }
  });

  function startMusic() {
    if (!musicStarted) {
      audio.src = cfg.music.src;
      audio.volume = 0;
      audio.load();
      musicStarted = true;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        setMusicUI(true);
        fadeInAudio();
      }).catch(() => setMusicUI(false));
    } else {
      setMusicUI(true);
      fadeInAudio();
    }
  }

  // Retry otomatis: bila play() awal diblokir/timeout, interaksi
  // pengguna berikutnya tetap memulai musik setelah cover terbuka.
  document.addEventListener('pointerdown', () => {
    if (cover.classList.contains('is-hidden') && musicStarted && audio.paused) {
      const p = audio.play();
      if (p && p.then) {
        p.then(() => { setMusicUI(true); fadeInAudio(); }).catch(() => {});
      }
    }
  }, { passive: true });

  musicBtn.addEventListener('click', () => {
    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
      setMusicUI(false);
    }
  });

  $('#open-invitation-btn').addEventListener('click', () => {
    cover.classList.add('is-hidden');
    document.body.style.overflow = '';
    startMusic();
  });
  document.body.style.overflow = 'hidden';
  // Safety: jika halaman di-restore dari bfcache dengan cover sudah tertutup,
  // pastikan scroll tidak terkunci.
  window.addEventListener('pageshow', () => {
    if (cover.classList.contains('is-hidden')) document.body.style.overflow = '';
  });

  /* ---------- Populasi konten dari config ---------- */

  // Hero
  $('#hero-groom').textContent = cfg.couple.groom.fullName;
  $('#hero-bride').textContent = cfg.couple.bride.fullName;
  $('#hero-groom-script').textContent = cfg.couple.groom.nickname || 'Faris';
  $('#hero-bride-script').textContent = cfg.couple.bride.nickname || 'Zain';
  $('#hero-date').textContent = cfg.weddingDateLabel;
  $('#hero-place').textContent = cfg.weddingDatePlace;
  $('#footer-date').textContent = cfg.weddingDateLabel;

  // Format tanggal editorial: "31 . 01 . 26"
  const wd = new Date(cfg.weddingDate);
  if (!isNaN(wd)) {
    $('#hero-date-big').textContent =
      `${pad(wd.getDate())} . ${pad(wd.getMonth() + 1)} . ${String(wd.getFullYear()).slice(2)}`;
  }

  // Quote / ayat
  if (cfg.quote) {
    $('#quote-arabic').textContent = cfg.quote.arabic || '';
    $('#quote-ref').textContent = cfg.quote.reference || '';
    $('#quote-translation').textContent = cfg.quote.translation || '';
  }

  // Kisah
  $('#groom-photo').src = cfg.couple.groom.photo;
  $('#groom-photo').alt = cfg.couple.groom.name;
  $('#groom-nick').textContent = cfg.couple.groom.nickname;
  $('#groom-name').textContent = cfg.couple.groom.fullName;
  $('#bride-photo').src = cfg.couple.bride.photo;
  $('#bride-photo').alt = cfg.couple.bride.name;
  $('#bride-nick').textContent = cfg.couple.bride.nickname;
  $('#bride-name').textContent = cfg.couple.bride.fullName;
  $('#story-kicker').textContent = cfg.story.kicker || '';
  const milestonesEl = $('#story-milestones');
  if (milestonesEl && cfg.story.milestones) {
    milestonesEl.innerHTML = cfg.story.milestones.map((m, i) => `
      <div class="timeline-item ${i % 2 ? 'alt' : ''}">
        <div class="timeline-dot" aria-hidden="true"></div>
        <div class="timeline-card">
          <p class="timeline-date">${escapeHtml(m.date || '')}</p>
          <p class="timeline-tag">${escapeHtml(m.tag || '')}</p>
          <h3 class="timeline-title">${escapeHtml(m.title || '')}</h3>
          <p class="timeline-text">${escapeHtml(m.text || '')}</p>
        </div>
      </div>`).join('');
  }

  /* ---------- Event status & countdown ---------- */

  function eventState(ev, now = Date.now()) {
    const start = new Date(ev.dateISO).getTime();
    const end = start + (ev.durationHours || 3) * 3600 * 1000;
    if (now < start) return 'upcoming';
    if (now <= end) return 'live';
    return 'done';
  }

  const STATE_LABEL = { upcoming: 'Akan Datang', live: 'Sedang Berlangsung', done: 'Telah Selesai' };

  // Cari event berikutnya untuk countdown utama
  function nextEvent(now = Date.now()) {
    const upcoming = cfg.events
      .map((ev) => ({ ev, start: new Date(ev.dateISO).getTime() }))
      .filter((x) => x.start > now)
      .sort((a, b) => a.start - b.start);
    return upcoming.length ? upcoming[0].ev : cfg.events[cfg.events.length - 1];
  }

  const countdownEl = $('#countdown');
  const heroCountdownEl = $('#hero-countdown');
  const statusEl = $('#event-status');
  let countdownTarget = null;
  let countdownFinished = false;

  function renderCountdown(now = Date.now()) {
    if (countdownFinished) return;
    const target = new Date(countdownTarget.dateISO).getTime();
    const diff = target - now;
    if (diff <= 0) {
      countdownFinished = true;
      // Cari event berikutnya; jika semua selesai, tampilkan pesan
      const nxt = nextEvent(now);
      if (nxt !== countdownTarget || diff <= 0) {
        if (new Date(nxt.dateISO).getTime() > now) {
          countdownTarget = nxt;
          countdownFinished = false;
          renderCountdown(now);
          return;
        }
      }
      countdownEl.classList.add('is-finished');
      countdownEl.innerHTML = '<p>Acara telah selesai. Terima kasih atas doa dan kehadirannya.</p>';
      if (heroCountdownEl) heroCountdownEl.innerHTML = '';
      statusEl.textContent = 'Seluruh rangkaian acara telah selesai. Terima kasih atas doa restu anda.';
      statusEl.className = 'event-status is-done reveal is-visible';
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff / 3600000) % 24);
    const minutes = Math.floor((diff / 60000) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    const cdHtml = `
      <div class="cd-unit"><div class="cd-num">${days}</div><div class="cd-label">Hari</div></div>
      <div class="cd-unit"><div class="cd-num">${pad(hours)}</div><div class="cd-label">Jam</div></div>
      <div class="cd-unit"><div class="cd-num">${pad(minutes)}</div><div class="cd-label">Menit</div></div>
      <div class="cd-unit"><div class="cd-num">${pad(seconds)}</div><div class="cd-label">Detik</div></div>`;
    countdownEl.innerHTML = cdHtml;
    if (heroCountdownEl) heroCountdownEl.innerHTML = cdHtml;
  }

  // Render kartu acara
  const eventGrid = $('#event-cards');
  cfg.events.forEach((ev) => {
    const state = eventState(ev);
    const card = document.createElement('article');
    card.className = `event-card is-${state}`;
    card.dataset.eventId = ev.id;
    card.innerHTML = `
      <img class="event-img" src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.title)}" loading="lazy" onerror="this.style.display='none'" />
      <div class="event-body">
        <p class="event-category">${escapeHtml(ev.category)}</p>
        <h3 class="event-title">${escapeHtml(ev.title)}</h3>
        <p class="event-when">
          <strong>${escapeHtml(ev.dateLabel)}</strong>
          ${escapeHtml(ev.timeLabel)}
        </p>
        <p class="event-desc">${escapeHtml(ev.description)}</p>
        <div class="event-venue">
          <i class="fa-solid fa-location-dot"></i>
          <span class="venue-name">${escapeHtml(ev.venue)}</span>
          ${escapeHtml(ev.address)}
        </div>
        <span class="event-badge ${state}">${STATE_LABEL[state]}</span>
        <div class="event-actions">
          <a class="btn btn-outline" href="${googleCalendarUrl(ev)}" target="_blank" rel="noopener">
            <i class="fa-solid fa-calendar-plus"></i> Google Kalender
          </a>
          <button class="btn btn-outline" type="button" data-ics="${ev.id}">
            <i class="fa-solid fa-download"></i> .ics
          </button>
          <a class="btn btn-primary" href="${escapeHtml(ev.mapsLink)}" target="_blank" rel="noopener">
            <i class="fa-solid fa-map-location-dot"></i> Google Maps
          </a>
        </div>
      </div>`;
    eventGrid.appendChild(card);
  });

  eventGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ics]');
    if (!btn) return;
    const ev = cfg.events.find((x) => x.id === btn.dataset.ics);
    if (ev) downloadIcs(ev);
  });

  // Status banner + countdown target
  function initEventStatus() {
    const now = Date.now();
    const states = cfg.events.map((ev) => ({ ev, state: eventState(ev, now) }));
    const anyLive = states.find((s) => s.state === 'live');
    const next = nextEvent(now);

    if (anyLive) {
      statusEl.textContent = `Acara ${anyLive.ev.title} sedang berlangsung. Sampai jumpa!`;
      statusEl.className = 'event-status is-live reveal is-visible';
      countdownTarget = anyLive.ev;
      // Tampilkan countdown menuju akhir acara live
      const start = new Date(anyLive.ev.dateISO).getTime();
      const end = start + (anyLive.ev.durationHours || 3) * 3600 * 1000;
      countdownTarget = { ...anyLive.ev, dateISO: new Date(end).toISOString() };
      countdownFinished = false;
      countdownEl.classList.remove('is-finished');
      renderCountdown(now);
      setInterval(renderCountdown, 1000);
      return;
    }

    const allDone = states.every((s) => s.state === 'done');
    if (allDone) {
      statusEl.textContent = 'Rangkaian acara telah selesai. Terima kasih atas doa restu anda.';
      statusEl.className = 'event-status is-done reveal is-visible';
      countdownEl.classList.add('is-finished');
      countdownEl.innerHTML = '<p>Terima kasih telah menjadi bagian dari hari bahagia kami.</p>';
      return;
    }

    countdownTarget = next;
    countdownFinished = false;
    countdownEl.classList.remove('is-finished');
    const nextState = eventState(next, now);
    statusEl.textContent = nextState === 'upcoming'
      ? `Menuju ${next.title} — ${next.dateLabel}`
      : '';
    if (nextState === 'upcoming') {
      statusEl.className = 'event-status reveal is-visible';
    }
    renderCountdown(now);
    setInterval(renderCountdown, 1000);
  }
  initEventStatus();

  /* ---------- Galeri & Lightbox ---------- */

  const galleryGrid = $('#gallery-grid');
  // Variasi aspect ratio editorial: tidak semua foto berukuran sama
  const ratioClass = (i) => (i % 5 === 1 ? 'wide' : i % 4 === 3 ? 'tall' : '');
  cfg.gallery.forEach((src, i) => {
    const item = document.createElement('figure');
    item.className = `gallery-item ${ratioClass(i)}`.trim();
    item.dataset.index = i;
    item.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(cfg.galleryAltPrefix)} ${i + 1}" loading="lazy" onerror="this.closest('.gallery-item').style.display='none'" />`;
    galleryGrid.appendChild(item);
  });

  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCounter = $('#lightbox-counter');
  let lightboxIndex = 0;

  function openLightbox(i) {
    lightboxIndex = (i + cfg.gallery.length) % cfg.gallery.length;
    lightboxImg.src = cfg.gallery[lightboxIndex];
    lightboxImg.alt = `${cfg.galleryAltPrefix} ${lightboxIndex + 1}`;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${cfg.gallery.length}`;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    if (cover.classList.contains('is-hidden')) document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  galleryGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item) openLightbox(Number(item.dataset.index));
  });

  $('.lightbox-close').addEventListener('click', closeLightbox);
  $('.lightbox-nav.prev').addEventListener('click', () => openLightbox(lightboxIndex - 1));
  $('.lightbox-nav.next').addEventListener('click', () => openLightbox(lightboxIndex + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
  });

  // Swipe sederhana untuk lightbox di mobile
  let touchStartX = null;
  lightbox.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      openLightbox(lightboxIndex + (dx < 0 ? 1 : -1));
    }
    touchStartX = null;
  }, { passive: true });

  /* ---------- Media: YouTube facade & TikTok lazy ---------- */

  const ytFacade = $('#youtube-facade');
  const ytFrame = $('#media [data-youtube]');
  const ytVideoId = cfg.media.youtube.videoId;

  $('#youtube-link').href = cfg.media.youtube.channelUrl;
  $('#youtube-channel').textContent = cfg.media.youtube.channelName;
  ytFacade.href = ytVideoId !== 'VIDEO_ID'
    ? `https://www.youtube.com/watch?v=${ytVideoId}`
    : cfg.media.youtube.channelUrl;

  if (ytVideoId !== 'VIDEO_ID') {
    // Thumbnail preview YouTube sebagai latar facade
    ytFacade.style.backgroundImage =
      'linear-gradient(rgba(15,15,15,0.45), rgba(15,15,15,0.55)), ' +
      `url(https://i.ytimg.com/vi/${ytVideoId}/hqdefault.jpg)`;
    ytFacade.style.backgroundSize = 'cover';
    ytFacade.style.backgroundPosition = 'center';
    ytFacade.addEventListener('click', (e) => {
      e.preventDefault();
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${ytVideoId}?autoplay=1&rel=0`;
      iframe.title = 'Video Prewedding';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      ytFrame.innerHTML = '';
      ytFrame.appendChild(iframe);
    });
  }

  // TikTok embed — muat script secara lazy
  const tiktokHandle = cfg.media.tiktok.handle.replace('@', '');
  const tiktokEmbed = $('#tiktok-embed');
  tiktokEmbed.setAttribute('cite', cfg.media.tiktok.embedUrl);
  tiktokEmbed.setAttribute('data-unique-id', tiktokHandle);
  const tiktokAnchor = $('#tiktok-link');
  tiktokAnchor.href = cfg.media.tiktok.profileUrl;
  tiktokAnchor.textContent = cfg.media.tiktok.handle;
  $('#tiktok-profile').href = cfg.media.tiktok.profileUrl;
  $('#tiktok-handle').textContent = cfg.media.tiktok.handle;

  function loadTikTok() {
    if (window.tiktokEmbedLoaded) return;
    window.tiktokEmbedLoaded = true;
    const s = document.createElement('script');
    s.src = 'https://www.tiktok.com/embed.js';
    s.async = true;
    document.body.appendChild(s);
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { loadTikTok(); io.disconnect(); }
      });
    }, { rootMargin: '200px' });
    io.observe(tiktokEmbed);
  } else {
    loadTikTok();
  }

  /* ---------- Amplop Digital ---------- */

  const giftTabs = $('#gift-tabs');
  const giftPanels = $('#gift-panels');

  cfg.gifts.forEach((gift, i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'gift-tab' + (i === 0 ? ' is-active' : '');
    tab.setAttribute('role', 'tab');
    tab.dataset.gift = gift.id;
    tab.textContent = gift.label;
    giftTabs.appendChild(tab);

    const panel = document.createElement('div');
    panel.className = 'gift-panel' + (i === 0 ? ' is-active' : '');
    panel.dataset.panel = gift.id;

    if (gift.type === 'bank') {
      const qrisHtml = cfg.qris ? `
        <div class="qris-box">
          <img src="${escapeHtml(cfg.qris.image)}" alt="${escapeHtml(cfg.qris.alt)}" loading="lazy"
            onerror="this.closest('.qris-box').style.display='none'" />
        </div>
        <div class="gift-alt qris-actions">
          <a class="qris-btn" href="${escapeHtml(cfg.qris.image)}" target="_blank" rel="noopener">
            <i class="fa-solid fa-expand"></i> Perbesar QRIS
          </a>
          <a class="qris-btn" href="${escapeHtml(cfg.qris.image)}" download="${escapeHtml(cfg.qris.downloadName)}">
            <i class="fa-solid fa-download"></i> Unduh QRIS
          </a>
        </div>` : '';
      panel.innerHTML = `
        <div class="bank-card">
          <div class="bc-brand"><i class="fa-solid fa-building-columns"></i> ${escapeHtml(gift.label)}</div>
          <div class="bc-number" data-acc="${escapeHtml(gift.number)}">${escapeHtml(gift.number)}</div>
          <div class="bc-holder">a.n. ${escapeHtml(gift.holder)}</div>
          <div class="bc-actions">
            <button type="button" class="btn-copy" data-copy="${escapeHtml(gift.number)}">
              <i class="fa-solid fa-copy"></i> Salin Nomor
            </button>
          </div>
        </div>
        ${qrisHtml}`;
    } else {
      panel.innerHTML = `
        <div class="bank-card">
          <div class="bc-brand"><i class="fa-solid fa-wallet"></i> ${escapeHtml(gift.label)}</div>
          <div class="bc-number" style="font-size:1.1rem; letter-spacing:0.02em;">${escapeHtml(gift.holder)}</div>
          <div class="bc-holder">${escapeHtml(gift.number)}</div>
          <div class="bc-actions">
            <a class="btn-copy" href="${escapeHtml(gift.number)}" target="_blank" rel="noopener" style="text-decoration:none;">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Buka Tautan
            </a>
          </div>
        </div>`;
    }
    giftPanels.appendChild(panel);
  });

  giftTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.gift-tab');
    if (!tab) return;
    $$('.gift-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
    $$('.gift-panel').forEach((p) =>
      p.classList.toggle('is-active', p.dataset.panel === tab.dataset.gift)
    );
  });

  giftPanels.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    btn.classList.add('is-copied');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin!';
    toast('Nomor rekening tersalin.');
    setTimeout(() => {
      btn.classList.remove('is-copied');
      btn.innerHTML = '<i class="fa-solid fa-copy"></i> Salin Nomor';
    }, 2200);
  });

  // Trakteer overlay (dompet digital)
  if (cfg.trakteer.enabled) {
    const s = document.createElement('script');
    s.src = cfg.trakteer.overlayScript;
    s.async = true;
    const showFallback = () => {
      const slot = $('#trakteer-slot');
      if (slot && !slot.innerHTML) {
        slot.innerHTML = `<a href="${cfg.trakteer.link}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:.55rem;padding:.8rem 1.7rem;border-radius:999px;border:1.5px solid var(--line);text-decoration:none;font-weight:600;color:var(--espresso);">Dompet Digital — Trakteer</a>`;
      }
    };
    s.onload = () => {
      try {
        // eslint-disable-next-line no-undef
        const trbtnId = trbtnOverlay.init(
          'Dompet Digital', '#2196F3', cfg.trakteer.link,
          'https://trakteer.id/images/mix/coffee.png', '40', 'inline'
        );
        // eslint-disable-next-line no-undef
        trbtnOverlay.draw(trbtnId);
      } catch (err) {
        showFallback();
      }
    };
    s.onerror = showFallback;
    document.body.appendChild(s);
  }

  /* ---------- Lokasi ---------- */

  $('#map-iframe').src = cfg.location.mapsEmbed;
  $('#map-link').href = cfg.location.mapsLink;

  /* ---------- RSVP ---------- */

  const rsvpForm = $('#rsvp-form');
  const rsvpMsg = $('#rsvp-message');
  const attendanceSel = $('#rsvp-attendance');
  const guestsField = $('#guests-field');
  const guestsInput = $('#rsvp-guests');
  const nameInput = $('#rsvp-name');

  nameInput.value = guestName;

  // Pill toggle kehadiran
  const attPills = $$('.att-pill');
  function setAttendance(value) {
    attendanceSel.value = value;
    attPills.forEach((p) => p.classList.toggle('is-active', p.dataset.att === value));
    const isHadir = value === 'Hadir';
    guestsField.hidden = !isHadir;
    guestsInput.required = isHadir;
    if (!isHadir) guestsInput.value = '';
    else if (!guestsInput.value) guestsInput.value = '1';
    attendanceSel.closest('.field').classList.remove('is-invalid');
  }
  attPills.forEach((p) => p.addEventListener('click', () => setAttendance(p.dataset.att)));

  // Stepper jumlah tamu
  const guestsMinus = $('#guests-minus');
  const guestsPlus = $('#guests-plus');
  function changeGuests(delta) {
    const cur = Math.max(1, parseInt(guestsInput.value, 10) || 1);
    guestsInput.value = Math.max(1, cur + delta);
    guestsInput.closest('.field').classList.remove('is-invalid');
  }
  guestsMinus.addEventListener('click', () => changeGuests(-1));
  guestsPlus.addEventListener('click', () => changeGuests(1));

  function showFormMessage(text, type) {
    rsvpMsg.textContent = text;
    rsvpMsg.className = `form-message ${type}`;
    rsvpMsg.hidden = false;
  }

  function validateRsvp() {
    let ok = true;
    const mark = (input, valid) => {
      input.closest('.field').classList.toggle('is-invalid', !valid);
      return valid;
    };
    ok = mark(nameInput, nameInput.value.trim().length > 0) && ok;
    ok = mark(attendanceSel, attendanceSel.value !== '') && ok;
    if (attendanceSel.value === 'Hadir') {
      ok = mark(guestsInput, Number(guestsInput.value) >= 1) && ok;
    }
    return ok;
  }

  ['input', 'change'].forEach((evt) => {
    rsvpForm.addEventListener(evt, (e) => {
      const field = e.target.closest('.field');
      if (field) field.classList.remove('is-invalid');
    });
  });

  // Buku ucapan (localStorage)
  const GUESTBOOK_KEY = 'wedding-guestbook-v1';

  function loadGuestbook() {
    try {
      return JSON.parse(localStorage.getItem(GUESTBOOK_KEY)) || [];
    } catch {
      return [];
    }
  }

  function renderGuestbook() {
    const list = loadGuestbook();
    const ul = $('#guestbook-list');
    const empty = $('#guestbook-empty');
    ul.innerHTML = '';
    empty.style.display = list.length ? 'none' : '';
    list.slice().reverse().forEach((item) => {
      const li = document.createElement('li');
      li.className = 'gb-card';
      const initial = (item.name || '?').trim().charAt(0).toUpperCase();
      const isYes = item.attendance === 'Hadir';
      li.innerHTML = `
        <div class="gb-avatar" aria-hidden="true">${escapeHtml(initial)}</div>
        <div class="gb-body">
          <div class="guestbook-name">
            ${escapeHtml(item.name)}
            <span class="attend ${isYes ? 'yes' : 'no'}">${isYes ? 'Hadir' : 'Berhalangan'}</span>
          </div>
          ${item.message ? `<p class="guestbook-msg">${escapeHtml(item.message)}</p>` : ''}
        </div>`;
      ul.appendChild(li);
    });
  }

  function saveGuestbook(item) {
    const list = loadGuestbook();
    list.push({ ...item, ts: Date.now() });
    try {
      localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(list.slice(-100)));
    } catch { /* storage penuh — abaikan */ }
    renderGuestbook();
  }

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    rsvpMsg.hidden = true;
    if (!validateRsvp()) {
      showFormMessage('Mohon lengkapi semua kolom yang wajib diisi.', 'error');
      return;
    }
    const name = nameInput.value.trim();
    const attendance = attendanceSel.value;
    const guests = attendance === 'Hadir' ? guestsInput.value : '0';
    const message = $('#rsvp-message-input').value.trim();

    const waText =
      `Halo, saya ingin konfirmasi kehadiran untuk pernikahan Faris & Zain:\n` +
      `Nama: ${name}\n` +
      `Kehadiran: ${attendance}\n` +
      (attendance === 'Hadir' ? `Jumlah Tamu: ${guests}\n` : '') +
      (message ? `Pesan: ${message}` : '');

    const waUrl = `https://wa.me/${cfg.rsvp.whatsappNumber}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank', 'noopener');

    saveGuestbook({ name, attendance, message });
    showFormMessage('✅ Konfirmasi terkirim! Silakan lanjutkan chat di WhatsApp.', 'success');
  });

  renderGuestbook();

  /* ---------- Share link modal ---------- */

  const shareModal = $('#share-modal');
  const shareForm = $('#share-form');
  const shareName = $('#share-name');
  const shareUrl = $('#share-url');

  function buildInviteLink(name) {
    const base = cfg.baseUrl || window.location.origin + window.location.pathname;
    return `${base}?to=${encodeURIComponent(name.trim())}`;
  }

  function buildWaShareText(name, link) {
    return (
      `Halo ${name}, kami mengundang anda ke pernikahan Faris & Zain.\n\n` +
      `Buka undangannya di sini:\n${link}`
    );
  }

  shareName.addEventListener('input', () => {
    shareUrl.value = shareName.value.trim() ? buildInviteLink(shareName.value) : '';
  });

  $('#share-link-btn').addEventListener('click', () => {
    shareName.value = '';
    shareUrl.value = '';
    shareModal.classList.add('is-open');
  });

  $$('.modal-close').forEach((btn) => {
    btn.addEventListener('click', () => $( '#' + btn.dataset.close).classList.remove('is-open'));
  });

  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) shareModal.classList.remove('is-open');
  });

  $('#share-copy').addEventListener('click', async () => {
    if (!shareUrl.value) return;
    try {
      await navigator.clipboard.writeText(shareUrl.value);
      toast('Link undangan tersalin.');
    } catch {
      shareUrl.select();
      document.execCommand('copy');
      toast('Link undangan tersalin.');
    }
  });

  shareForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = shareName.value.trim();
    if (!name) return;
    const link = buildInviteLink(name);
    const waUrl = `https://wa.me/?text=${encodeURIComponent(buildWaShareText(name, link))}`;
    window.open(waUrl, '_blank', 'noopener');
    shareModal.classList.remove('is-open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      shareModal.classList.remove('is-open');
      closeLightbox();
    }
  });

  /* ---------- Navigasi: scrollspy, reveal, navbar ---------- */

  const navbar = $('#navbar');
  const sections = $$('main .section, main header');
  const navMap = new Map();

  $$('.nav-links a').forEach((a) => navMap.set(a.getAttribute('href').slice(1), a));
  $$('.bn-item').forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    if (!navMap.has(id)) navMap.set(id, []);
    const arr = navMap.get(id);
    if (Array.isArray(arr)) arr.push(a); else navMap.set(id, [arr, a]);
  });
  // Section tanpa nav item sendiri mewarisi highlight tetangga terdekat
  if (navMap.has('kisah')) navMap.set('story', navMap.get('kisah'));
  if (navMap.has('home')) navMap.set('quote', navMap.get('home'));

  function setActiveNav(id) {
    navMap.forEach((targets, key) => {
      const list = Array.isArray(targets) ? targets : [targets];
      list.forEach((el) => el.classList.toggle('is-active', key === id));
    });
  }

  const scrollSpy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) setActiveNav(en.target.id);
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach((s) => { if (s.id) scrollSpy.observe(s); });

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });
  navbar.classList.toggle('is-scrolled', window.scrollY > 40);

  // Reveal on scroll
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          revealIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach((el) => revealIO.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Ambient particles (golden dust) ---------- */

  const canvas = $('#particles');
  const ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;

  function initParticles() {
    if (!canvas || !ctx || reduceMotion) {
      if (canvas) canvas.style.display = 'none';
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const count = Math.min(42, Math.floor(window.innerWidth / 32));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.1 + 0.6,
      vy: -(Math.random() * 0.22 + 0.07),
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.45 + 0.12,
    }));

    let rafId = null;
    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y += p.vy;
        p.x += Math.sin(p.phase += 0.008) * 0.12;
        if (p.y < -12) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        const twinkle = 0.55 + 0.45 * Math.sin(p.phase * 1.7);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217,195,154,${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        tick();
      }
    });
  }

  /* ---------- Scroll progress + parallax ---------- */

  const progressBar = $('#scroll-progress');
  const parallaxEls = $$('[data-parallax]');
  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
    if (!reduceMotion) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.1;
        el.style.transform = `translateY(${(y * speed).toFixed(1)}px)`;
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();

  initParticles();
})();
