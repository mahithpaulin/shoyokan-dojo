/* ==========================================================================
   Shōyōkan Dōjō — Client Interactions
   Weighted, restrained, zero-bloat vanilla JavaScript.
   ========================================================================== */

(function () {
  "use strict";

  const KATA_ARCHIVE = {
    heian: {
      rank: "8th Kyū Foundation",
      title: "Heian Shodan",
      kanji: "平安初段",
      meaning: "“Peaceful Mind, First Level”",
      count: "21 kyodō",
      lineage: "Shuri-te (Itosu)",
      time: "~40 seconds",
      stance: "Zenkutsu & kōkutsu",
      body:
        "Students often rush past Heian Shodan after passing their first grading, yet every mature mechanic lives here: shifting weight cleanly before turning the head, closing the armpit on down-blocks, and dropping the tailbone inside back-stance knife hands. We revisit it every Monday morning alongside black belts.",
      cue: "“Arrive on the foot before the shoulder begins to speak.”"
    },
    tekki: {
      rank: "4th Kyū Intermediate",
      title: "Tekki Shodan",
      kanji: "鉄騎初段",
      meaning: "“Iron Horse Riding, First Level”",
      count: "29 kyodō",
      lineage: "Shuri-te / Naihanchi",
      time: "~45 seconds",
      stance: "Kiba-dachi only",
      body:
        "Performed strictly along one horizontal line, Tekki removes the luxury of stepping away. Every turn teaches lateral hip vibration, close-quarter elbow shielding, and grounded knee tension without leaning outward.",
      cue: "“Imagine your feet seated inside wet clay between two narrow timber walls.”"
    },
    bassai: {
      rank: "2nd Kyū / Shōdan Core",
      title: "Bassai Dai",
      kanji: "披塞大",
      meaning: "“To Penetrate a Fortress”",
      count: "42 kyodō",
      lineage: "Shuri-te (Matsumura)",
      time: "~65 seconds",
      stance: "Dynamic shifts",
      body:
        "Heavy, direct, and unmistakable in cadence. Bassai Dai trains students to redirect force from the waist and immediately counter along a broken angle — shifting seamlessly from quiet waiting blocks to sharp mountain punches.",
      cue: "“No decoration on the turn. Fall heavy into the line, then rise empty.”"
    },
    kanku: {
      rank: "Shōdan Required",
      title: "Kankū Dai",
      kanji: "観空大",
      meaning: "“To View the Sky”",
      count: "65 kyodō",
      lineage: "Shuri-te (Kūsankū)",
      time: "~95 seconds",
      stance: "Full canon range",
      body:
        "One of the longest classical blueprints in Shōtōkan, containing almost every essential angle, drop, sweep, and double block found across the five Heian forms. Fatigue surfaces around count forty, revealing whether breathing truly lives in the lower abdomen.",
      cue: "“Look cleanly through the hands at dawn; let the pace breathe between peaks.”"
    },
    jion: {
      rank: "Shōdan / Nidan",
      title: "Jion",
      kanji: "慈恩",
      meaning: "“Compassion and Gratitude”",
      count: "47 kyodō",
      lineage: "Tomari-te lineage",
      time: "~70 seconds",
      stance: "Square upright frame",
      body:
        "Named after the Buddhist tradition yet completely austere in movement, Jion prizes symmetrical stillness, exact elbow height, and calm linear authority. It punishes hurried footwork more honestly than almost any other form.",
      cue: "“Keep the crown of your head at one height from start to bow.”"
    },
    hangetsu: {
      rank: "Nidan Study",
      title: "Hangetsu",
      kanji: "半月",
      meaning: "“Half-Moon”",
      count: "41 kyodō",
      lineage: "Naha-te / Seisan root",
      time: "~85 seconds",
      stance: "Hangetsu-dachi",
      body:
        "Our clearest bridge to older Okinawan internal conditioning. Slow pressurized drawing breaths tighten the inner thighs and pelvic floor before releasing sharply into forward arcs — ideal practice for longevity across middle age.",
      cue: "“Exhale like warm steam sliding off iron; never trap breath behind the jaw.”"
    },
    sochin: {
      rank: "Sandan & Senior",
      title: "Sōchin",
      kanji: "壯鎭",
      meaning: "“Strength and Calm”",
      count: "40 kyodō",
      lineage: "Aragaki lineage",
      time: "~70 seconds",
      stance: "Fudō-dachi (rooted)",
      body:
        "Built around the immovable diagonal stance fudō-dachi, Sōchin asks senior practitioners to hold steady composure while driving forward through broad rising deflections. Its rhythm feels like heavy timber settling cleanly onto stone.",
      cue: "“Neither stiff nor hurried — settle the hips until the floor answers back.”"
    }
  };

  /* 1. Sticky header & subtle scroll rule */
  const header = document.getElementById("siteHeader");
  const scrollFill = document.getElementById("scrollProgress");
  const heroImg = document.getElementById("heroImg");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 64);

    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (docH > 0 && scrollFill) {
      const ratio = Math.min(1, Math.max(0, y / docH));
      scrollFill.style.transform = `scaleX(${ratio})`;
    }

    if (!prefersReduced && heroImg && y < window.innerHeight * 1.15) {
      heroImg.style.transform = `scale(1.03) translateY(${(y * 0.08).toFixed(1)}px)`;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Active nav link highlight */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-desktop a"));

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* 3. Quiet scroll reveals */
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revObserver.observe(el));
  }

  /* 4. Live Kyoto clock & next floor session */
  const clockEl = document.getElementById("kyotoClock");
  const statusEl = document.getElementById("floorStatus");

  const WEEKLY_SESSIONS = [
    { day: 1, start: 6 * 60 + 30, end: 7 * 60 + 45, label: "Dawn Kihon & Heian" },
    { day: 1, start: 18 * 60 + 30, end: 19 * 60 + 45, label: "Adult Foundations" },
    { day: 2, start: 16 * 60 + 45, end: 17 * 60 + 45, label: "Youth Division" },
    { day: 2, start: 19 * 60, end: 20 * 60 + 30, label: "Kumite & Ma-ai" },
    { day: 3, start: 6 * 60 + 30, end: 7 * 60 + 45, label: "Dawn Classical Kata" },
    { day: 4, start: 16 * 60 + 45, end: 17 * 60 + 45, label: "Youth Division" },
    { day: 4, start: 19 * 60, end: 20 * 60 + 30, label: "Bunkai & Exchange" },
    { day: 5, start: 6 * 60 + 30, end: 7 * 60 + 45, label: "Dawn Open Review" },
    { day: 6, start: 10 * 60 + 30, end: 12 * 60, label: "Kobudō & Senior Kata" }
  ];
  const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function updateKyotoClock() {
    if (!clockEl || !statusEl) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        weekday: "short",
        hour12: false
      });
      const parts = fmt.formatToParts(now);
      const hr = parseInt(parts.find((p) => p.type === "hour").value, 10) % 24;
      const mn = parseInt(parts.find((p) => p.type === "minute").value, 10);
      const wd = parts.find((p) => p.type === "weekday").value;
      const dayIdx = DAY_SHORT.indexOf(wd);
      const curMin = hr * 60 + mn;

      clockEl.textContent = `${String(hr).padStart(2, "0")}:${String(mn).padStart(2, "0")} JST`;

      let liveSession = WEEKLY_SESSIONS.find(
        (s) => s.day === dayIdx && curMin >= s.start && curMin < s.end
      );
      if (liveSession) {
        statusEl.textContent = `Floor in session · ${liveSession.label}`;
        return;
      }

      // Find next upcoming session
      let best = null;
      let bestDelta = Infinity;
      for (const s of WEEKLY_SESSIONS) {
        let dayDiff = (s.day - dayIdx + 7) % 7;
        let minDiff = dayDiff * 1440 + (s.start - curMin);
        if (minDiff <= 0) minDiff += 7 * 1440;
        if (minDiff < bestDelta) {
          bestDelta = minDiff;
          best = s;
        }
      }
      if (best) {
        const sh = String(Math.floor(best.start / 60)).padStart(2, "0");
        const sm = String(best.start % 60).padStart(2, "0");
        const when = best.day === dayIdx ? "Today" : DAY_SHORT[best.day];
        statusEl.textContent = `Next · ${when} ${sh}:${sm} ${best.label}`;
      }
    } catch {
      clockEl.textContent = "Kyoto · JST";
    }
  }
  updateKyotoClock();
  setInterval(updateKyotoClock, 30000);

  /* 5. Practice Ledger Accordion */
  const practiceRows = Array.from(document.querySelectorAll(".practice-row"));
  practiceRows.forEach((row) => {
    const trigger = row.querySelector(".practice-row__trigger");
    trigger.addEventListener("click", () => {
      const wasOpen = row.classList.contains("is-open");
      practiceRows.forEach((r) => {
        r.classList.remove("is-open");
        r.querySelector(".practice-row__trigger").setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        row.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* 6. Kata Archive Switcher */
  const kataTabs = Array.from(document.querySelectorAll(".kata-tab"));
  const dossier = document.getElementById("kataDossier");
  const kFields = {
    rank: document.getElementById("kataRank"),
    title: document.getElementById("kataTitle"),
    kanji: document.getElementById("kataKanji"),
    meaning: document.getElementById("kataMeaning"),
    count: document.getElementById("kataCount"),
    lineage: document.getElementById("kataLineage"),
    time: document.getElementById("kataTime"),
    stance: document.getElementById("kataStance"),
    body: document.getElementById("kataBody"),
    cue: document.getElementById("kataCue")
  };

  let kataSwapTimer = null;
  kataTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-kata");
      const data = KATA_ARCHIVE[key];
      if (!data || tab.classList.contains("is-active")) return;

      kataTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      dossier.classList.add("is-switching");
      clearTimeout(kataSwapTimer);
      kataSwapTimer = setTimeout(() => {
        kFields.rank.textContent = data.rank;
        kFields.title.textContent = data.title;
        kFields.kanji.textContent = data.kanji;
        kFields.meaning.textContent = data.meaning;
        kFields.count.textContent = data.count;
        kFields.lineage.textContent = data.lineage;
        kFields.time.textContent = data.time;
        kFields.stance.textContent = data.stance;
        kFields.body.textContent = data.body;
        kFields.cue.textContent = data.cue;
        dossier.classList.remove("is-switching");
      }, 170);
    });
  });

  /* 7. Schedule Filtering */
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const scheduleRows = Array.from(document.querySelectorAll("#scheduleBody tr"));
  const scheduleCount = document.getElementById("scheduleCount");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      filterTabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      let visible = 0;
      scheduleRows.forEach((row) => {
        const tags = (row.getAttribute("data-tags") || "").split(/\s+/);
        const match = filter === "all" || tags.includes(filter);
        row.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      scheduleCount.textContent =
        visible === 1 ? "Showing 1 weekly session" : `Showing ${visible} weekly sessions`;
    });
  });

  /* 8. Dojo Kun View Toggle */
  const kunMinimal = document.getElementById("kunBtnMinimal");
  const kunNotes = document.getElementById("kunBtnNotes");
  const kunList = document.getElementById("kunList");

  if (kunMinimal && kunNotes && kunList) {
    kunMinimal.addEventListener("click", () => {
      kunMinimal.classList.add("is-active");
      kunNotes.classList.remove("is-active");
      kunList.classList.remove("show-notes");
    });
    kunNotes.addEventListener("click", () => {
      kunNotes.classList.add("is-active");
      kunMinimal.classList.remove("is-active");
      kunList.classList.add("show-notes");
    });
  }

  /* 9. Mobile Navigation Drawer */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileClose = document.getElementById("mobileClose");

  function closeMobileDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function openMobileDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  if (navToggle && mobileDrawer && mobileClose) {
    navToggle.addEventListener("click", openMobileDrawer);
    mobileClose.addEventListener("click", closeMobileDrawer);
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  /* 10. Trial Practice Request Modal */
  const modal = document.getElementById("trialModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const doneModalBtn = document.getElementById("doneModalBtn");
  const trialForm = document.getElementById("trialForm");
  const trialConfirm = document.getElementById("trialConfirmation");
  const sessionSelect = document.getElementById("trialSession");
  const copyRefBtn = document.getElementById("copyRefBtn");
  let lastTrigger = null;

  function openModal(prefillSession, triggerEl) {
    closeMobileDrawer();
    lastTrigger = triggerEl || document.activeElement;
    trialForm.hidden = false;
    trialConfirm.hidden = true;

    if (prefillSession && sessionSelect) {
      const opt = Array.from(sessionSelect.options).find(
        (o) => o.value === prefillSession || o.textContent.trim() === prefillSession.trim()
      );
      if (opt) sessionSelect.value = opt.value;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      document.getElementById("trialName")?.focus();
    }, 120);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-modal='true']").forEach((btn) => {
    btn.addEventListener("click", () => openModal(null, btn));
  });

  document.querySelectorAll(".tt-book").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-session"), btn));
  });

  modalCloseBtn?.addEventListener("click", closeModal);
  doneModalBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeModal();
      else if (mobileDrawer?.classList.contains("is-open")) closeMobileDrawer();
    }
  });

  trialForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("trialName");
    const emailInput = document.getElementById("trialEmail");
    const errName = document.getElementById("errName");
    const errEmail = document.getElementById("errEmail");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    let valid = true;

    errName.textContent = "";
    errEmail.textContent = "";

    if (name.length < 2) {
      errName.textContent = "Please enter your name for the floor register.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEmail.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (!valid) return;

    const chosenSession = sessionSelect.value;
    const refNum = `SYK-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 8999))}`;
    document.getElementById("receiptRef").textContent = refNum;
    document.getElementById("receiptSession").textContent = chosenSession.split(" — ")[0];
    document.getElementById("confirmSummary").textContent =
      `Thank you, ${name}. Your trial note for ${chosenSession} has been recorded for demo confirmation (${email}). Arrive fifteen minutes early at the Teramachi-dōri cedar gate.`;

    trialForm.hidden = true;
    trialConfirm.hidden = false;
    trialForm.reset();
    copyRefBtn.textContent = "Copy reference";
  });

  copyRefBtn?.addEventListener("click", () => {
    const refText = document.getElementById("receiptRef").textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(refText).then(() => {
        copyRefBtn.textContent = "Copied";
        setTimeout(() => (copyRefBtn.textContent = "Copy reference"), 2000);
      });
    } else {
      copyRefBtn.textContent = refText;
    }
  });
})();
