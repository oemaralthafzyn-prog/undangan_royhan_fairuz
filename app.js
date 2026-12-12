(function initWeddingApp() {
  "use strict";

  const USER_WISHES_STORAGE_KEY = "royhan_fairuz_user_wishes_v1";
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyekzb_CV9sHmlTaJzVTrnMhEltRd5Z8fFMlKLf2yHrTy3KA74cu4evzzNEsYY7TaY-/exec";

  function extractInitialWishes() {
    const store = window.WeddingWishesStore || {};
    const data = window.WEDDING_WISHES_DATA || {};

    if (Array.isArray(data.initial_wishes)) {
      return data.initial_wishes;
    }
    if (Array.isArray(data.wishes)) {
      return data.wishes;
    }
    if (Array.isArray(store.wishesData)) {
      return store.wishesData;
    }
    if (Array.isArray(window.WEDDING_WISHES?.initial_wishes)) {
      return window.WEDDING_WISHES.initial_wishes;
    }
    return [];
  }

  function parseCombinedIdTimestamp(rawVal) {
    const str = String(rawVal || "").trim();
    if (!str) return { id: "", timestamp: "" };
    if (!str.includes("|")) return { id: str, timestamp: "" };
    const parts = str.split(/\s*\|\s*/);
    return {
      id: (parts[0] || "").trim(),
      timestamp: parts.slice(1).join(" | ").trim()
    };
  }

  function normalizeWishRecord(item, index = 0) {
    if (!item || typeof item !== "object") return null;

    const combined = parseCombinedIdTimestamp(item.idTimestamp || item.id);
    const name = String(
      item.name || item.senderName || item.nama || "Tamu Undangan"
    ).trim() || "Tamu Undangan";
    const text = String(
      item.text || item.wishMessage || item.wish_message || item.message || item.ucapan || item.pesan || ""
    ).trim();
    const arabic = String(item.arabic || "").trim();
    const badge = String(
      item.badge || item.relation || item.hubungan || item.status || "Doa & Ucapan"
    ).trim();

    const rawCategory = String(item.category || item.stream || item.kategori || "haru")
      .trim()
      .toLowerCase();
    const category = ["haru", "becanda", "keluarga"].includes(rawCategory)
      ? rawCategory
      : rawCategory.includes("keluarga") || rawCategory.includes("family")
        ? "keluarga"
        : rawCategory.includes("becanda") || rawCategory.includes("wanti") || rawCategory.includes("lucu") || rawCategory.includes("fun")
          ? "becanda"
          : "haru";

    const id = combined.id || (item.id
      ? String(item.id)
      : `wish-${String(index + 1).padStart(4, "0")}`);
    const timestamp = String(item.timestamp || combined.timestamp || item.createdAt || "").trim();
    const stream = String(item.stream || "initial").trim() || "initial";
    const sourceGroup = String(item.sourceGroup || item.source_group || "").trim();
    const specialFlags = String(item.specialFlags || item.special_flags || "").trim();
    const sheetStatus = String(item.sheetStatus || item.status || "Approved").trim() || "Approved";

    return Object.assign({}, item, {
      id,
      timestamp,
      stream,
      sourceGroup,
      specialFlags,
      sheetStatus,
      name,
      text,
      arabic,
      badge,
      category
    });
  }

  const rawStore = window.WeddingWishesStore || {};
  const fallbackWishes = extractInitialWishes()
    .map((item, idx) => normalizeWishRecord(item, idx))
    .filter((item) => item && item.text.length > 0);

  function loadSavedUserWishes() {
    try {
      const raw = localStorage.getItem(USER_WISHES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((x, idx) => normalizeWishRecord(x, idx))
        .filter((x) => x && x.text.length > 0);
    } catch (_) {
      return [];
    }
  }

  function saveUserWishesToStorage(list) {
    try {
      localStorage.setItem(USER_WISHES_STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // Abaikan jika storage penuh atau diblokir browser
    }
  }

  function mergeUniqueWishes(baseList, extraList) {
    const seen = new Set();
    const result = [];

    const pushItem = (rawItem) => {
      const item = normalizeWishRecord(rawItem, result.length);
      if (!item || !item.text) return;

      const key = item.id
        ? `id:${String(item.id).trim().toLowerCase()}`
        : `nt:${item.name.trim().toLowerCase()}|${item.text.trim().toLowerCase()}`;
      if (seen.has(key)) return;
      seen.add(key);
      result.push(item);
    };

    (Array.isArray(extraList) ? extraList : []).forEach(pushItem);
    (Array.isArray(baseList) ? baseList : []).forEach(pushItem);
    return result;
  }

  let userSubmittedWishes = loadSavedUserWishes();
  let wishesData = mergeUniqueWishes(fallbackWishes, userSubmittedWishes);
  let liveStreamQueue = Array.isArray(rawStore.liveStreamQueue)
    ? [...rawStore.liveStreamQueue]
    : Array.isArray(window.WEDDING_WISHES_DATA?.live_stream_wishes)
      ? [...window.WEDDING_WISHES_DATA.live_stream_wishes]
      : Array.isArray(window.WEDDING_WISHES_DATA?.liveStreamQueue)
        ? [...window.WEDDING_WISHES_DATA.liveStreamQueue]
        : [];

  function buildSheetPayload(wish, defaultStream = "live_stream") {
    const norm = normalizeWishRecord(wish) || {};
    const msgText = String(
      norm.text || wish?.wishMessage || wish?.text || wish?.message || ""
    ).trim();
    return {
      id: norm.id || `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: norm.timestamp || new Date().toISOString(),
      senderName: norm.name,
      badge: norm.badge,
      category: norm.category,
      stream: wish && wish.stream ? wish.stream : defaultStream,
      sourceGroup: norm.sourceGroup || "web-rsvp",
      arabic: norm.arabic || "",
      specialFlags: norm.specialFlags || "",
      wishMessage: msgText,
      text: msgText,
      status: norm.sheetStatus || "Approved"
    };
  }

  const sheetSendQueue = [];
  let isProcessingSheetQueue = false;

  async function sendSinglePayloadToAppsScript(payloadObj) {
    const endpoint = String(APPS_SCRIPT_URL || window.WEDDING_APPS_SCRIPT_URL || "").trim();
    if (!endpoint || typeof fetch !== "function") return false;

    try {
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payloadObj)
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  function processSheetQueue() {
    if (isProcessingSheetQueue || sheetSendQueue.length === 0) return;
    isProcessingSheetQueue = true;

    const nextPayload = sheetSendQueue.shift();
    sendSinglePayloadToAppsScript(nextPayload).finally(() => {
      setTimeout(() => {
        isProcessingSheetQueue = false;
        if (sheetSendQueue.length > 0) {
          processSheetQueue();
        }
      }, 450);
    });
  }

  function postToAppsScript(payloadObj) {
    if (!payloadObj || typeof payloadObj !== "object") return false;
    sheetSendQueue.push(payloadObj);
    processSheetQueue();
    return true;
  }

  async function syncWishesFromSheet() {
    const endpoint = String(APPS_SCRIPT_URL || window.WEDDING_APPS_SCRIPT_URL || "").trim();
    if (!endpoint || typeof fetch !== "function") return;

    try {
      const sep = endpoint.includes("?") ? "&" : "?";
      const res = await fetch(`${endpoint}${sep}action=wishes&_t=${Date.now()}`, {
        cache: "no-store"
      });
      if (!res.ok) return;
      const json = await res.json();
      const sheetRows = Array.isArray(json?.data)
        ? json.data
        : Array.isArray(json?.wishes)
          ? json.wishes
          : [];
      if (sheetRows.length === 0) return;

      const normalizedSheet = sheetRows
        .map((row, idx) =>
          normalizeWishRecord(
            Object.assign({}, row, {
              name: row.senderName || row.name,
              text: row.wishMessage || row.text,
              sheetStatus: row.status || row.sheetStatus || "Approved"
            }),
            idx
          )
        )
        .filter((x) => x && x.text.length > 0);

      if (normalizedSheet.length === 0) return;

      const sheetLive = normalizedSheet.filter((w) =>
        /live/i.test(String(w.stream || ""))
      );
      const sheetStatic = normalizedSheet.filter(
        (w) => !/live/i.test(String(w.stream || ""))
      );

      wishesData = mergeUniqueWishes(
        mergeUniqueWishes(normalizedSheet, mergeUniqueWishes(wishesData, sheetStatic)),
        userSubmittedWishes
      );

      if (sheetLive.length > 0) {
        const existingIds = new Set(
          wishesData.map((w) => String(w.id || "").trim().toLowerCase())
        );
        const queuedIds = new Set(
          liveStreamQueue.map((q) =>
            String(normalizeWishRecord(q)?.id || "").trim().toLowerCase()
          )
        );
        sheetLive.forEach((lw) => {
          const lid = String(lw.id || "").trim().toLowerCase();
          if (!existingIds.has(lid) && !queuedIds.has(lid)) {
            queuedIds.add(lid);
            liveStreamQueue.push(lw);
          }
        });
      }

      renderWishes();
    } catch (_) {
      // Tetap lanjutkan pakai data lokal jika jaringan / CORS / Apps Script belum siap
    }
  }

  window.WeddingWishSync = {
    syncFromSheet: syncWishesFromSheet,
    syncLocalBatchToSheet: async function syncLocalBatchToSheet(batchSize = 100) {
      const initialList = Array.isArray(window.WEDDING_WISHES_DATA?.initial_wishes)
        ? window.WEDDING_WISHES_DATA.initial_wishes.map((x) => buildSheetPayload(x, "initial"))
        : [];
      const liveList = Array.isArray(window.WEDDING_WISHES_DATA?.live_stream_wishes)
        ? window.WEDDING_WISHES_DATA.live_stream_wishes.map((x) => buildSheetPayload(x, "live_stream"))
        : [];
      const combined = [...initialList, ...liveList];
      let sentBatches = 0;

      for (let i = 0; i < combined.length; i += batchSize) {
        const chunk = combined.slice(i, i + batchSize);
        const ok = await sendSinglePayloadToAppsScript({
          action: "syncBatch",
          items: chunk
        });
        if (ok) sentBatches++;
      }
      return { totalItems: combined.length, sentBatches };
    }
  };

  const normalizeSequence =
    typeof rawStore.normalizeSequence === "function"
      ? (list) => {
          try {
            const copy = Array.isArray(list) ? [...list] : [];
            const res = rawStore.normalizeSequence(copy);
            return Array.isArray(res) ? res : copy;
          } catch (_) {
            return Array.isArray(list) ? [...list] : [];
          }
        }
      : (list) => (Array.isArray(list) ? [...list] : []);

  function extractNameTokens(item) {
    try {
      const rawName = String(item && item.name ? item.name : "").trim().toLowerCase();
      if (!rawName) {
        return { firstWord: "", initial: "", syllableKey: "" };
      }

      const cleaned = rawName.replace(/[^a-z0-9\s]+/g, " ").trim();
      const parts = cleaned.split(/\s+/).filter(Boolean);
      const firstWord = parts[0] || "";
      const initial = firstWord ? firstWord.charAt(0) : "";

      const phonetic = firstWord
        .replace(/^(vi|va|ve)/, "v_")
        .replace(/^(he|ha|hi)/, "h_")
        .replace(/^(ri|ry)/, "r_")
        .replace(/^(di|dy)/, "d_")
        .replace(/^(fi|fe|fa)/, "f_")
        .replace(/^(sy|sh)/, "s_")
        .replace(/y([aiueo])/g, "i$1");

      const syllableMatch = phonetic.match(/^[a-z_]*[bcdfghjklmnpqrstvwxz]?[aiueo]{1,2}/);
      const syllableKey = syllableMatch ? syllableMatch[0] : phonetic.slice(0, 3);

      return { firstWord, initial, syllableKey };
    } catch (_) {
      return { firstWord: "", initial: "", syllableKey: "" };
    }
  }

  function spreadByFirstName(items) {
    if (!Array.isArray(items) || items.length <= 2) {
      return Array.isArray(items) ? [...items] : [];
    }

    try {
      const enriched = items.map((item) => ({
        item,
        meta: extractNameTokens(item)
      }));

      const arranged = [];
      const recentMeta = [];
      const lookbackLimit = 4;

      while (enriched.length > 0) {
        let bestIdx = 0;
        let bestPenalty = Infinity;

        for (let i = 0; i < enriched.length; i++) {
          const cand = enriched[i].meta;
          let penalty = 0;

          for (let back = 0; back < recentMeta.length; back++) {
            const prev = recentMeta[recentMeta.length - 1 - back];
            const distance = back + 1;
            const weight = 1 / distance;

            if (cand.firstWord && prev.firstWord && cand.firstWord === prev.firstWord) {
              penalty += 1000 * weight;
            }
            if (cand.syllableKey && prev.syllableKey && cand.syllableKey === prev.syllableKey) {
              penalty += 250 * weight;
            }
            if (cand.initial && prev.initial && cand.initial === prev.initial) {
              penalty += 60 * weight;
            }
          }

          if (penalty < bestPenalty) {
            bestPenalty = penalty;
            bestIdx = i;
            if (bestPenalty === 0) break;
          }
        }

        const [picked] = enriched.splice(bestIdx, 1);
        arranged.push(picked.item);
        recentMeta.push(picked.meta);
        if (recentMeta.length > lookbackLimit) {
          recentMeta.shift();
        }
      }

      return arranged;
    } catch (_) {
      return [...items];
    }
  }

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
  let activeObjectUrls = [];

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

  function safeDecodeParam(rawValue) {
    const normalized = rawValue.replace(/\+/g, " ");
    try {
      return decodeURIComponent(normalized);
    } catch (_) {
      return normalized;
    }
  }

  (function initGuestAndCover() {
    function parseGuestFromUrl() {
      try {
        const searchStr = window.location.search || "";
        const match = searchStr.match(/[?&]to=([^&#]*)/i);
        const params = new URLSearchParams(searchStr);
        const rawTo = (match && match[1]) || params.get("to") || "";
        if (!rawTo) return "";
        return safeDecodeParam(rawTo)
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

  function revokeLocalAudioUrls() {
    activeObjectUrls.forEach((url) => {
      try {
        URL.revokeObjectURL(url);
      } catch (_) {}
    });
    activeObjectUrls = [];
  }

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
      revokeLocalAudioUrls();

      const nextTracks = files.map((file, i) => {
        const objUrl = URL.createObjectURL(file);
        activeObjectUrls.push(objUrl);
        return {
          title: file.name.replace(/\.[^/.]+$/, ""),
          artist: `File Lokal HP #${i + 1}`,
          src: objUrl
        };
      });

      nasheedPlaylist.splice(0, nasheedPlaylist.length, ...nextTracks);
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
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(UI_TEXT[currentLang].icsToast);
    });
  }

  function getFilteredWishes() {
    const ordered = normalizeSequence(wishesData);
    const filtered = ordered.filter((rawItem) => {
      const item = normalizeWishRecord(rawItem);
      if (!item || !item.text) return false;
      const matchCat = currentFilter === "all" || item.category === currentFilter;
      const q = currentSearch.trim().toLowerCase();
      const nameStr = item.name.toLowerCase();
      const textStr = item.text.toLowerCase();
      const badgeStr = item.badge.toLowerCase();
      const arabicStr = item.arabic;
      const matchText =
        !q ||
        nameStr.includes(q) ||
        textStr.includes(q) ||
        badgeStr.includes(q) ||
        (arabicStr && arabicStr.includes(q));
      return matchCat && matchText;
    });

    return spreadByFirstName(filtered);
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
      .map((rawW) => {
        const w = normalizeWishRecord(rawW);
        return `
          <div class="wish-item">
            <div class="wish-top">
              <span class="wish-author">${escapeHtml(w.name)}</span>
              <span class="wish-badge">${escapeHtml(w.badge)}</span>
            </div>
            ${w.arabic ? `<span class="wish-arabic" dir="rtl">${escapeHtml(w.arabic)}</span>` : ""}
            <div class="wish-text">${escapeHtml(w.text)}</div>
          </div>`;
      })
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
      const nameInput = document.getElementById("guestNameInput");
      const attSelect = document.getElementById("attendanceSelect");
      const catSelect = document.getElementById("wishCategory");
      const wishInput = document.getElementById("wishInput");

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const attVal = attSelect ? attSelect.value : "";
      const rawCatVal = catSelect ? String(catSelect.value || "").trim().toLowerCase() : "haru";
      const wishVal = wishInput ? wishInput.value.trim() : "";
      if (!nameVal || !wishVal) return;

      const normalizedCategory = rawCatVal.includes("keluarga")
        ? "keluarga"
        : rawCatVal.includes("becanda") || rawCatVal.includes("wanti")
          ? "becanda"
          : "haru";

      const badgeLabel = [attVal, catSelect && catSelect.value ? catSelect.value : ""]
        .filter(Boolean)
        .join(" • ") || "Doa & Ucapan";

      const newWish = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: nameVal,
        badge: badgeLabel,
        category: normalizedCategory,
        stream: "live_stream",
        sourceGroup: "web-rsvp",
        sheetStatus: "Approved",
        text: wishVal,
        wishMessage: wishVal,
        createdAt: new Date().toISOString()
      };

      userSubmittedWishes.unshift(newWish);
      saveUserWishesToStorage(userSubmittedWishes);
      wishesData = mergeUniqueWishes(wishesData, [newWish]);

      postToAppsScript(buildSheetPayload(newWish, "live_stream"));

      currentFilter = "all";
      currentSearch = "";
      currentPage = 1;
      const searchEl = document.getElementById("wishSearchInput");
      if (searchEl) searchEl.value = "";
      document.querySelectorAll(".chip-btn").forEach((b, idx) => b.classList.toggle("active", idx === 0));

      renderWishes();
      if (wishInput) wishInput.value = "";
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
            wishesData = mergeUniqueWishes(wishesData, [nextUniqueWish]);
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
  syncWishesFromSheet();
  setInterval(() => {
    syncWishesFromSheet();
  }, 20000);

  if (wishesData.length === 0 && typeof fetch === "function") {
    fetch("./wishes.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((jsonData) => {
        if (!jsonData) return;
        const list = Array.isArray(jsonData.initial_wishes)
          ? jsonData.initial_wishes
          : Array.isArray(jsonData.wishesData)
            ? jsonData.wishesData
            : Array.isArray(jsonData.wishes)
              ? jsonData.wishes
              : Array.isArray(jsonData)
                ? jsonData
                : [];
        if (list.length > 0 && wishesData.length === 0) {
          wishesData = mergeUniqueWishes(list, userSubmittedWishes);
          if (liveStreamQueue.length === 0) {
            const extraQueue = jsonData.live_stream_wishes || jsonData.liveStreamQueue;
            if (Array.isArray(extraQueue)) {
              liveStreamQueue = [...extraQueue];
            }
          }
          renderWishes();
        }
      })
      .catch(() => {});
  }
})();
