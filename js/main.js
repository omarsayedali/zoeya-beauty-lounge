/* ============================================================
   ZOEYA Beauty Lounge — interactions
   Vanilla JS. No dependencies. Offline-first.
   ============================================================ */
(function () {
  "use strict";

  const STORE_KEY = "zoeya-lang";
  const SUPPORTED = ["en", "ar"];

  /* ---------- i18n ---------- */
  function getDict(lang) {
    return (window.I18N && window.I18N[lang]) || {};
  }

  function applyLang(lang) {
    if (!SUPPORTED.includes(lang)) lang = "en";
    const dict = getDict(lang);
    const html = document.documentElement;

    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    // text content
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in dict)) return;
      const val = dict[key];
      // allow simple inline markup (e.g. <strong>) from trusted dictionary
      if (/[<&]/.test(val)) el.innerHTML = val;
      else el.textContent = val;
    });

    // attribute translations: data-i18n-attr (single attr name in data-i18n-attr) — used for <title>/meta content
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const attr = el.getAttribute("data-i18n-attr");
      const key = el.getAttribute("data-i18n");
      if (key && key in dict) el.setAttribute(attr, dict[key]);
    });

    // explicit attribute keys: data-i18n-attr-alt / data-i18n-attr-aria-label
    document.querySelectorAll("[data-i18n-attr-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-attr-alt");
      if (key in dict) el.setAttribute("alt", dict[key]);
    });
    document.querySelectorAll("[data-i18n-attr-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-attr-aria-label");
      if (key in dict) el.setAttribute("aria-label", dict[key]);
    });

    // <title> + meta description (they carry data-i18n already, handled above for text;
    // ensure document.title stays in sync)
    if (dict["meta.title"]) document.title = dict["meta.title"];

    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    // keep lightbox caption in sync if open
    if (lightboxState.open) updateLightbox();
  }

  function initLang() {
    let lang = "en";
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved && SUPPORTED.includes(saved)) lang = saved;
    } catch (e) {}
    applyLang(lang);

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("lang") === "ar" ? "en" : "ar";
        applyLang(next);
      });
    }
  }

  /* ---------- nav scroll state ---------- */
  function initNavScroll() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mobile drawer ---------- */
  function initDrawer() {
    const burger = document.getElementById("navBurger");
    const drawer = document.getElementById("drawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const closeBtn = document.getElementById("drawerClose");
    if (!burger || !drawer || !backdrop) return;

    let lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      backdrop.hidden = false;
      requestAnimationFrame(() => {
        drawer.classList.add("is-open");
        backdrop.classList.add("is-open");
      });
      drawer.setAttribute("aria-hidden", "false");
      burger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      const firstLink = drawer.querySelector("a, button");
      if (firstLink) firstLink.focus();
    }
    function close() {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      setTimeout(() => { backdrop.hidden = true; }, 450);
      if (lastFocus) lastFocus.focus();
    }

    burger.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------- lightbox ---------- */
  const lightboxState = { open: false, index: 0, items: [] };

  function initLightbox() {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lbImg");
    const closeBtn = document.getElementById("lbClose");
    const prevBtn = document.getElementById("lbPrev");
    const nextBtn = document.getElementById("lbNext");
    const photos = Array.from(document.querySelectorAll(".gphoto"));
    if (!lb || !img || !photos.length) return;

    lightboxState.items = photos.map((p) => ({
      full: p.getAttribute("data-full"),
      altKey: p.getAttribute("data-alt-key"),
    }));

    let lastFocus = null;

    window.updateLightbox = function updateLightbox() {
      const it = lightboxState.items[lightboxState.index];
      if (!it) return;
      const dict = getDict(document.documentElement.getAttribute("lang"));
      img.src = it.full;
      img.alt = (it.altKey && dict[it.altKey]) || "";
    };

    function openAt(i) {
      lastFocus = document.activeElement;
      lightboxState.index = i;
      lightboxState.open = true;
      window.updateLightbox();
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }
    function close() {
      lightboxState.open = false;
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    function step(dir) {
      const n = lightboxState.items.length;
      lightboxState.index = (lightboxState.index + dir + n) % n;
      window.updateLightbox();
    }

    photos.forEach((p, i) => p.addEventListener("click", () => openAt(i)));
    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => step(-1));
    nextBtn.addEventListener("click", () => step(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });

    document.addEventListener("keydown", (e) => {
      if (!lightboxState.open) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(document.documentElement.dir === "rtl" ? -1 : 1);
      else if (e.key === "ArrowLeft") step(document.documentElement.dir === "rtl" ? 1 : -1);
    });
  }

  /* ---------- footer year ---------- */
  function initYear() {
    const y = document.getElementById("year");
    // Date is allowed at runtime in the browser
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- init ---------- */
  function init() {
    initLang();
    initNavScroll();
    initDrawer();
    initReveal();
    initLightbox();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
