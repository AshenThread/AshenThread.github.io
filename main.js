// Navigation, language, and scroll behavior.
(function () {
  const header = document.querySelector("header");
  const navToggle = document.querySelector(".nav-toggle");
  const navbar = document.getElementById("primary-navigation");
  const navLinksContainer = navbar ? navbar.querySelector(".nav-links") : null;
  const backToTop = document.querySelector(".back-to-top");
  const langBtns = document.querySelectorAll(".lang-btn");

  if (!header) return;

  const copy = {
    en: {
      title: "Ismael Zambrano — Backend and AI-assisted web developer",
      description:
        "Ismael Zambrano, Interactive Media Design student at USFQ (expected May 2028). REST APIs and web apps with TypeScript, Express, MongoDB, Supabase, and React.",
      locale: "en_US",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    es: {
      title: "Ismael Zambrano — Desarrollador web backend y asistido por IA",
      description:
        "Ismael Zambrano, estudiante de Diseño de Medios Interactivos en la USFQ (graduación prevista en mayo de 2028). APIs REST y apps web con TypeScript, Express, MongoDB, Supabase y React.",
      locale: "es_EC",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
    },
  };

  function setMeta(selector, attr, value) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute(attr, value);
  }

  function menuIsOpen() {
    return Boolean(navbar && navbar.classList.contains("open"));
  }

  function syncMenuLabel() {
    if (!navToggle) return;
    const lang = document.documentElement.lang === "es" ? "es" : "en";
    const label = menuIsOpen() ? copy[lang].menuClose : copy[lang].menuOpen;
    navToggle.setAttribute("aria-label", label);
    navToggle.setAttribute("aria-expanded", menuIsOpen() ? "true" : "false");
  }

  function applyLang(lang) {
    const next = lang === "es" ? "es" : "en";
    document.documentElement.lang = next;
    const pack = copy[next];
    document.title = pack.title;
    setMeta('meta[name="description"]', "content", pack.description);
    setMeta('meta[property="og:title"]', "content", pack.title);
    setMeta('meta[property="og:description"]', "content", pack.description);
    setMeta('meta[property="og:locale"]', "content", pack.locale);
    setMeta('meta[name="twitter:title"]', "content", pack.title);
    setMeta('meta[name="twitter:description"]', "content", pack.description);
    langBtns.forEach((btn) => {
      const on = btn.dataset.lang === next;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try {
      localStorage.setItem("ashenthread_lang", next);
    } catch (error) {
      /* private mode */
    }
    syncMenuLabel();
  }

  function toggleMenu() {
    if (!navbar || !navToggle) return;
    navbar.classList.toggle("open");
    syncMenuLabel();
  }

  if (navToggle) navToggle.addEventListener("click", toggleMenu);

  if (navLinksContainer) {
    navLinksContainer.addEventListener("click", function (event) {
      if (event.target.closest("a") && menuIsOpen()) {
        navbar.classList.remove("open");
        syncMenuLabel();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuIsOpen()) {
      navbar.classList.remove("open");
      syncMenuLabel();
      navToggle.focus();
    }
  });

  let lastScroll = window.pageYOffset;
  let ticking = false;

  function onScroll() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");

    if (backToTop) {
      backToTop.classList.toggle("visible", currentScroll > 400);
    }

    lastScroll = currentScroll;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  let saved = "en";
  try {
    saved = localStorage.getItem("ashenthread_lang") || document.documentElement.lang || "en";
  } catch (error) {
    saved = document.documentElement.lang || "en";
  }
  applyLang(saved);
})();
