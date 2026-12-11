(function initWeddingApp() {
  "use strict";

  const rawStore = window.WeddingWishesStore || {};
  const fallbackWishes = Array.isArray(rawStore.wishesData)
    ? rawStore.wishesData
    : Array.isArray(window.WEDDING_WISHES?.initial_wishes)
      ? window.WEDDING_WISHES.initial_wishes
      : [];

  let wishesData = Array.isArray(fallbackWishes) ? [...fallbackWishes] : [];
  let liveStreamQueue = Array.isArray(rawStore.liveStreamQueue)
    ? [...rawStore.liveStreamQueue]
    : [];
  const normalizeSequence =
    typeof rawStore.normalizeSequence === "function"
      ? rawStore.normalizeSequence
      : (list) => (Array.isArray(list) ? list : []);

  const UI_TEXT = {
    id: {
      coverKicker: "Undangan Pernikahan",
      eventShortMeta: "Ahad, 20 Desember 2026 • Hotel Grand Mercure Mirama Malang",
      guestLabel: "Kepada Yth.",
      guestDefault: "Tamu Undangan",
      openBtn: "Buka Undangan",
      heroTogether: "Bersama Keluarga Besar",
      heroHonour: "Memohon Kehadiran & Doa Restu Anda Pada Acara Pernikahan Kami",
      cdDays: "Hari",
      cdHours: "Jam",
      cdMinutes: "Menit",
      cdSeconds: "Detik",
      nowSelected: "Sedang Dipilih",
      loopActiveText: "Mode: Putar Terus (Loop)",
      loopOnceText: "Mode: Sekali Putar",
      prevTrack: "« Sebelumnya",
      playPause: "Putar / Jeda",
      nextTrack: "Berikutnya »",
      loopActive: "Loop: Aktif",
      loopInactive: "Loop: Nonaktif",
      pickLocalAudio: "Pilih File MP3 dari HP (Bisa Pilih Sekaligus)",
      coupleTag: "Calon Pengantin",
      coupleTitle: "Dua Hati Disatukan",
      coupleDesc: "Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan akad nikah dan resepsi pernikahan putra-putri kami.",
      groomRole: "Mempelai Pria",
      brideRole: "Mempelai Wanita",
      sonOf: "Putra dari",
      daughterOf: "Putri dari",
      verseText: "“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”",
      eventTag: "Rangkaian Acara",
      eventTitle: "Waktu & Tempat",
      eventDesc: "Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kebahagiaan tersendiri bagi keluarga besar kedua mempelai.",
      akadBadge: "Prosesi Sakral",
      akadTitle: "Akad Nikah",
      receptionTitle: "Resepsi Pernikahan",
      lblDate: "Hari/Tgl",
      lblTime: "Waktu",
      lblHall: "Ruangan",
      lblVenue: "Tempat",
      dateFull: "Ahad, 20 Desember 2026",
      akadTime: "08.00 WIB – Selesai",
      receptionTime: "10.00 – 12.00 WIB",
      venueSub: "Ahad, 20 Desember 2026 • Grand Ballroom",
      openMaps: "Buka Google Maps",
      saveCalendar: "Simpan ke Kalender (.ics)",
      rsvpTag: "Doa & Konfirmasi",
      rsvpTitle: "RSVP & Ucapan Sahabat",
      rsvpDesc: "Kirimkan konfirmasi kehadiran serta doa atau pesan hangat untuk Royhan (Roy / Al / Althaf) dan Fairuz (Fay).",
      inputNameLbl: "Nama Lengkap / Panggilan",
      inputNamePh: "Contoh: Raka Pratama",
      inputAttLbl: "Konfirmasi Kehadiran",
      attYes: "Insya Allah Hadir",
      attMaybe: "Masih Menyesuaikan Jadwal",
      attNo: "Berhalangan Hadir (Kirim Doa)",
      inputWishLbl: "Ucapan, Doa, atau Pesan",
      inputWishPh: "Tulis doa terbaik atau pesan hangat untuk Roy & Fay...",
      submitRsvp: "Kirim Ucapan & Konfirmasi",
      searchPh: "Cari nama, Roy, Al, Althaf, Fay, Surabaya Mengaji, Malang Mengaji...",
      filterAll: "Semua",
      filterHaru: "Haru & Doa",
      filterBecanda: "Becanda & Wanti-wanti",
      filterKeluarga: "Keluarga",
      prevPage: "« Sebelumnya",
      nextPage: "Berikutnya »",
      wishesSuffix: "Ucapan",
      pageOf: (p, t) => `Halaman ${p} dari ${t}`,
      footerNote: "Kehadiran dan doa restu Bapak/Ibu/Saudara/i sudah lebih dari cukup bagi kami. Sampai jumpa di Hotel Grand Mercure Mirama Malang.",
      icsToast: "Jadwal acara berhasil diunduh (.ics)",
      rsvpToast: "Ucapan dan konfirmasi kamu sudah terkirim!"
    },
    en: {
      coverKicker: "The Wedding Invitation",
      eventShortMeta: "Sunday, December 20, 2026 • Hotel Grand Mercure Mirama Malang",
      guestLabel: "Dear",
      guestDefault: "Honored Guest",
      openBtn: "Open Invitation",
      heroTogether: "Together With Their Families",
      heroHonour: "Request The Honour Of Your Presence At Their Wedding",
      cdDays: "Days",
      cdHours: "Hours",
      cdMinutes: "Minutes",
      cdSeconds: "Seconds",
      nowSelected: "Now Selected",
      loopActiveText: "Mode: Continuous Loop",
      loopOnceText: "Mode: Play Once",
      prevTrack: "« Previous",
      playPause: "Play / Pause",
      nextTrack: "Next »",
      loopActive: "Loop: On",
      loopInactive: "Loop: Off",
      pickLocalAudio: "Choose MP3 Files From Device (Multiple Allowed)",
      coupleTag: "Bride & Groom",
      coupleTitle: "Two Hearts United",
      coupleDesc: "Seeking the grace and pleasure of Allah SWT, we warmly invite you to share in the wedding ceremony and reception.",
      groomRole: "The Groom",
      brideRole: "The Bride",
      sonOf: "Son of",
      daughterOf: "Daughter of",
      verseText: "“And among His signs is that He created for you from yourselves mates that you may find tranquility in them, and He placed between you affection and mercy.”",
      eventTag: "Wedding Schedule",
      eventTitle: "Time & Venue",
      eventDesc: "Your presence and prayers are a cherished blessing for both of our families.",
      akadBadge: "Sacred Ceremony",
      akadTitle: "Nikah Contract",
      receptionTitle: "Wedding Reception",
      lblDate: "Date",
      lblTime: "Time",
      lblHall: "Hall",
      lblVenue: "Venue",
      dateFull: "Sunday, December 20, 2026",
      akadTime: "08:00 AM WIB – Finish",
      receptionTime: "10:00 AM – 12:00 PM WIB",
      venueSub: "Sunday, December 20, 2026 • Grand Ballroom",
      openMaps: "Open Google Maps",
      saveCalendar: "Save to Calendar (.ics)",
      rsvpTag: "Prayers & RSVP",
      rsvpTitle: "RSVP & Guest Wishes",
      rsvpDesc: "Send your attendance confirmation along with warm wishes or prayers for Royhan (Roy / Al / Althaf) and Fairuz (Fay).",
      inputNameLbl: "Full Name / Nickname",
      inputNamePh: "Example: Raka Pratama",
      inputAttLbl: "Attendance Confirmation",
      attYes: "Insya Allah Attending",
      attMaybe: "Confirming Schedule",
      attNo: "Unable to Attend (Sending Prayers)",
      inputWishLbl: "Wishes, Prayers, or Message",
      inputWishPh: "Write your heartfelt wishes or message for Roy & Fay...",
      submitRsvp: "Send Wish & RSVP",
      searchPh: "Search name, Roy, Al, Althaf, Fay, Surabaya Mengaji, Malang Mengaji...",
      filterAll: "All",
      filterHaru: "Heartfelt & Prayers",
      filterBecanda: "Playful & Friendly Notes",
      filterKeluarga: "Family",
      prevPage: "« Previous",
      nextPage: "Next »",
      wishesSuffix: "Wishes",
      pageOf: (p, t) => `Page ${p} of ${t}`,
      footerNote: "Your presence and prayers already mean the world to us. We look forward to welcoming you at Hotel Grand Mercure Mirama Malang.",
      icsToast: "Calendar event downloaded (.ics)",
      rsvpToast: "Your wish and RSVP have been submitted!"
    }
  };

  let currentLang = "id";
  let hasUrlGuestName = false;
  let currentTrackIndex = 0;
  let isLooping = true;
  let currentFilter = "all";
  let currentSearch = "";
  let currentPage = 1;
  const perPage = 20;

  const audioPlayer = document.getElementById("nasheedPlayer");
  const currentTrackTitle = document.getElementById("currentTrackTitle");
  const trackListEl = document.getElementById("nasheedTrackList");
  const toggleLoopBtn = document.getElementById("toggleLoopBtn");
  const loopStatusLabel = document.getElementById("loopStatusLabel");

  function showToast(msg) {
    const toast = document.getElementById("toastBox");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.lang = currentLang;
    const dict = UI_TEXT[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key === "guestDefault" && hasUrlGuestName) return;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    const nameInput = document.getElementById("guestNameInput");
    const wishInput = document.getElementById("wishInput");
    const searchInput = document.getElementById("wishSearchInput");
    if (nameInput) nameInput.placeholder = dict.inputNamePh;
    if (wishInput) wishInput.placeholder = dict.inputWishPh;
    if (searchInput) searchInput.placeholder = dict.searchPh;

    if (toggleLoopBtn) {
      toggleLoopBtn.textContent = isLooping ? dict.loopActive : dict.loopInactive;
    }
    if (loopStatusLabel) {
      loopStatusLabel.textContent = isLooping ? dict.loopActiveText : dict.loopOnceText;
    }

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.textContent = currentLang === "id" ? "ID | EN" : "EN | ID";
    }

    if (window.RoyalTheme && typeof window.RoyalTheme.syncThemeLabels === "function") {
      window.RoyalTheme.syncThemeLabels(currentLang);
    }

    renderWishes();
  }

  (function initGuestAndCover() {
    function parseGuestFromUrl() {
      try {
        const searchStr = window.location.search || "";
        const match = searchStr.match(/[?&]to=([^&#]*)/i);
        const params = new URLSearchParams(searchStr);
        const rawTo = (match && match[1]) || params.get("to") || "";
        if (!rawTo) return "";
        return decodeURIComponent(rawTo.replace(/\+/g, " "))
          .replace(/^kepada(\s+yth\.?)?\s*/i, "")
          .trim();
      } catch (_) {
        return "";
      }
    }

    function applyGuestName() {
      const cleanName = parseGuestFromUrl();
      const guestEl = document.getElementById("coverGuestName");
      const nameInput = document.getElementById("guestNameInput");
      if (cleanName && guestEl) {
        hasUrlGuestName = true;
        guestEl.textContent = cleanName;
        if (nameInput && !nameInput.value) {
          nameInput.value = cleanName;
        }
      }
    }

    function revealInvitation(e) {
      if (e && e.cancelable) e.preventDefault();
      const overlay = document.getElementById("coverOverlay");
      if (overlay) {
        overlay.classList.add("hidden");
        overlay.style.setProperty("display", "none", "important");
        overlay.style.setProperty("pointer-events", "none", "important");
      }
      if (audioPlayer && typeof audioPlayer.play === "function") {
        audioPlayer.play().catch(() => {});
      }
    }

    window.__openWeddingInvitation = revealInvitation;

    document.addEventListener("DOMContentLoaded", applyGuestName);
    window.addEventListener("load", applyGuestName);
    applyGuestName();

    ["click", "pointerup", "touchend"].forEach((evtName) => {
      document.addEventListener(
        evtName,
        (e) => {
          if (e.target && e.target.closest("#openInvitationBtn")) {
            revealInvitation(e);
          }
        },
        { passive: false, capture: true }
      );
    });
  })();

  const langToggleBtn = document.getElementById("langToggleBtn");
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "id" ? "en" : "id");
    });
  }

  const targetDate = new Date("2026-12-20T08:00:00+07:00").getTime();
  function updateCountdown() {
    const diff = Math.max(0, targetDate - Date.now());
    const dEl = document.getElementById("cdDays");
    const hEl = document.getElementById("cdHours");
    const mEl = document.getElementById("cdMinutes");
    const sEl = document.getElementById("cdSeconds");
    if (dEl) dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    if (hEl) hEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    if (mEl) mEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    if (sEl) sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  const nasheedPlaylist = [
    { title: "I Rise", artist: "Muhammad al Muqit", src: "./" + encodeURI("i-rise.MP3") },
    { title: "Blessings of Love", artist: "Muhammad Al-Muqit", src: "./" + encodeURI("nasheed_028_blessings_of_love.mp3") },
    { title: "Wedding Nasheed", artist: "Muhammad Al-Muqit", src: "./" + encodeURI("ssvid.net--Wedding-Nasheed-Muhammad-Al-Muqit-English-Lyrics_128kbps.m4a.mp3") }
  ];

  function renderPlaylistUI() {
    if (!trackListEl) return;
    trackListEl.innerHTML = nasheedPlaylist
      .map(
        (item, idx) => `
          <button class="track-item ${idx === currentTrackIndex ? "active" : ""}" type="button" data-track-idx="${idx}">
            <span>${idx + 1}. ${escapeHtml(item.title)}</span>
            <span class="track-meta">${escapeHtml(item.artist)}</span>
          </button>`
      )
      .join("");
  }

  function loadTrack(index, autoPlay = false) {
    currentTrackIndex = (index + nasheedPlaylist.length) % nasheedPlaylist.length;
    const track = nasheedPlaylist[currentTrackIndex];
    if (currentTrackTitle) {
      currentTrackTitle.textContent = `${track.title} — ${track.artist}`;
    }
    if (audioPlayer) {
      audioPlayer.src = track.src;
    }
    renderPlaylistUI();
    if (autoPlay && audioPlayer) {
      audioPlayer.play().catch(() => {});
    }
  }

  loadTrack(0, false);

  const localAudioPicker = document.getElementById("localAudioPicker");
  if (localAudioPicker) {
    localAudioPicker.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      nasheedPlaylist.splice(
        0,
        nasheedPlaylist.length,
        ...files.map((file, i) => ({
          title: file.name.replace(/\.[^/.]+$/, ""),
          artist: `File Lokal HP #${i + 1}`,
          src: URL.createObjectURL(file)
        }))
      );
      loadTrack(0, true);
      showToast(`${files.length} file audio siap diputar!`);
    });
  }

  if (trackListEl) {
    trackListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-track-idx]");
      if (btn) loadTrack(Number(btn.getAttribute("data-track-idx")), true);
    });
  }

  const prevTrackBtn = document.getElementById("prevTrackBtn");
  const nextTrackBtn = document.getElementById("nextTrackBtn");
  const togglePlayBtn = document.getElementById("togglePlayBtn");

  if (prevTrackBtn) prevTrackBtn.addEventListener("click", () => loadTrack(currentTrackIndex - 1, true));
  if (nextTrackBtn) nextTrackBtn.addEventListener("click", () => loadTrack(currentTrackIndex + 1, true));
  if (togglePlayBtn) {
    togglePlayBtn.addEventListener("click", () => {
      if (!audioPlayer) return;
      if (audioPlayer.paused) {
        audioPlayer.play().catch(() => showToast("Ketuk 'Pilih File MP3 dari HP' jika browser memblokir akses file lokal"));
      } else {
        audioPlayer.pause();
      }
    });
  }

  if (toggleLoopBtn) {
    toggleLoopBtn.addEventListener("click", () => {
      isLooping = !isLooping;
      const dict = UI_TEXT[currentLang];
      toggleLoopBtn.textContent = isLooping ? dict.loopActive : dict.loopInactive;
      if (loopStatusLabel) {
        loopStatusLabel.textContent = isLooping ? dict.loopActiveText : dict.loopOnceText;
      }
    });
  }

  if (audioPlayer) {
    audioPlayer.addEventListener("ended", () => {
      if (isLooping) loadTrack(currentTrackIndex + 1, true);
    });
  }

  const downloadIcsBtn = document.getElementById("downloadIcsBtn");
  if (downloadIcsBtn) {
    downloadIcsBtn.addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Royhan & Fairuz Wedding//ID",
        "BEGIN:VEVENT",
        "DTSTART:20261220T010000Z",
        "DTEND:20261220T050000Z",
        "SUMMARY:Pernikahan Royhan Althaf Omar & Fairuz Aulia Humaira",
        "LOCATION:Grand Ballroom, Hotel Grand Mercure Malang Mirama, Jl. Raden Panji Suroso No. 07, Purwodadi, Kec. Blimbing, Kota Malang, Jawa Timur 65126",
        "DESCRIPTION:Akad Nikah 08.00 WIB & Resepsi 10.00-12.00 WIB di Grand Ballroom, Hotel Grand Mercure Malang Mirama.",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Pernikahan-Royhan-Fairuz.ics";
      a.click();
      URL.revokeObjectURL(url);
      showToast(UI_TEXT[currentLang].icsToast);
    });
  }

  function getFilteredWishes() {
    const ordered = normalizeSequence(wishesData);
    return ordered.filter((item) => {
      if (!item) return false;
      const matchCat = currentFilter === "all" || item.category === currentFilter;
      const q = currentSearch.trim().toLowerCase();
      const nameStr = String(item.name || "").toLowerCase();
      const textStr = String(item.text || "").toLowerCase();
      const arabicStr = String(item.arabic || "");
      const matchText =
        !q ||
        nameStr.includes(q) ||
        textStr.includes(q) ||
        (arabicStr && arabicStr.includes(q));
      return matchCat && matchText;
    });
  }

  function renderWishes() {
    const dict = UI_TEXT[currentLang];
    const filtered = getFilteredWishes();
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * perPage;
    const slice = filtered.slice(start, start + perPage);

    const listEl = document.getElementById("wishesList");
    const countEl = document.getElementById("wishesCountLabel");
    const pageInfoEl = document.getElementById("pageInfo");
    const prevBtn = document.getElementById("prevPageBtn");
    const nextBtn = document.getElementById("nextPageBtn");

    if (countEl) countEl.textContent = `${filtered.length.toLocaleString("id-ID")} ${dict.wishesSuffix}`;
    if (pageInfoEl) pageInfoEl.textContent = dict.pageOf(currentPage, totalPages);
    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

    if (!listEl) return;

    if (slice.length === 0) {
      listEl.innerHTML = `<div class="wish-item"><div class="wish-text">${currentLang === "id" ? "Tidak ada ucapan yang cocok dengan pencarian atau filter ini." : "No wishes match your search or filter."}</div></div>`;
      return;
    }

    listEl.innerHTML = slice
      .map(
        (w) => `
          <div class="wish-item">
            <div class="wish-top">
              <span class="wish-author">${escapeHtml(w.name)}</span>
              <span class="wish-badge">${escapeHtml(w.badge)}</span>
            </div>
            ${w.arabic ? `<span class="wish-arabic" dir="rtl">${escapeHtml(w.arabic)}</span>` : ""}
            <div class="wish-text">${escapeHtml(w.text)}</div>
          </div>`
      )
      .join("");
  }

  const filterChips = document.getElementById("filterChips");
  if (filterChips) {
    filterChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-btn");
      if (!btn) return;
      document.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter") || "all";
      currentPage = 1;
      renderWishes();
    });
  }

  const wishSearchInput = document.getElementById("wishSearchInput");
  if (wishSearchInput) {
    wishSearchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      currentPage = 1;
      renderWishes();
    });
  }

  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  if (prevPageBtn) {
    prevPageBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderWishes();
      }
    });
  }
  if (nextPageBtn) {
    nextPageBtn.addEventListener("click", () => {
      const totalPages = Math.max(1, Math.ceil(getFilteredWishes().length / perPage));
      if (currentPage < totalPages) {
        currentPage++;
        renderWishes();
      }
    });
  }

  const rsvpForm = document.getElementById("rsvpForm");
  if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("guestNameInput").value.trim();
      const attVal = document.getElementById("attendanceSelect").value;
      const wishVal = document.getElementById("wishInput").value.trim();
      if (!nameVal || !wishVal) return;

      wishesData.unshift({ name: nameVal, badge: attVal, category: "haru", text: wishVal });
      currentFilter = "all";
      currentSearch = "";
      currentPage = 1;
      const searchEl = document.getElementById("wishSearchInput");
      if (searchEl) searchEl.value = "";
      document.querySelectorAll(".chip-btn").forEach((b, idx) => b.classList.toggle("active", idx === 0));

      renderWishes();
      document.getElementById("wishInput").value = "";
      showToast(UI_TEXT[currentLang].rsvpToast);
    });
  }

  (function startOnceOnlyWishesStream() {
    const intervalsMs = [4000, 5600, 7200, 4800, 8400, 6200];

    function scheduleNextWish() {
      if (liveStreamQueue.length === 0) return;

      const chosenMs = intervalsMs[Math.floor(Math.random() * intervalsMs.length)];
      setTimeout(() => {
        if (liveStreamQueue.length === 0) return;

        if (currentSearch.trim() === "" && currentPage === 1) {
          const nextUniqueWish = liveStreamQueue.shift();
          if (nextUniqueWish) {
            wishesData.unshift(nextUniqueWish);
            renderWishes();

            const firstCard = document.querySelector("#wishesList .wish-item");
            if (firstCard) {
              firstCard.style.transition = "background-color 0.65s ease";
              firstCard.style.backgroundColor = "#fff3d6";
              setTimeout(() => {
                firstCard.style.backgroundColor = "";
              }, 950);
            }
          }
        }

        scheduleNextWish();
      }, chosenMs);
    }

    scheduleNextWish();
  })();

  applyLanguage("id");

  // Fallback jika wishes.js belum mengisi window.WeddingWishesStore saat app.js dieksekusi
  if (wishesData.length === 0 && typeof fetch === "function") {
    fetch("./wishes.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((jsonData) => {
        if (!jsonData) return;
        const list = Array.isArray(jsonData.initial_wishes)
          ? jsonData.initial_wishes
          : Array.isArray(jsonData.wishesData)
            ? jsonData.wishesData
            : Array.isArray(jsonData)
              ? jsonData
              : [];
        if (list.length > 0 && wishesData.length === 0) {
          wishesData = [...list];
          if (Array.isArray(jsonData.liveStreamQueue) && liveStreamQueue.length === 0) {
            liveStreamQueue = [...jsonData.liveStreamQueue];
          }
          renderWishes();
        }
      })
      .catch(() => {});
  }
})();
