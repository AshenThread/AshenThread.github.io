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
      title: "Ismael Zambrano — Backend Developer | TypeScript, Node.js & APIs | Unity, VR & AR",
      description:
        "Ismael Zambrano designs backend systems in TypeScript and Node.js, Unity games, and VR and AR apps. AI-accelerated development: he designs the architecture and integrates AI tools to speed up implementation. USFQ, expected May 2028.",
      locale: "en_US",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    es: {
      title: "Ismael Zambrano — Desarrollador backend | TypeScript, Node.js y APIs | Unity, RV y RA",
      description:
        "Ismael Zambrano diseña sistemas backend en TypeScript y Node.js, juegos en Unity y apps de realidad virtual y aumentada. Desarrollo acelerado con IA: diseña la arquitectura e integra herramientas de IA para acelerar la implementación. USFQ, mayo de 2028.",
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
    syncAlts();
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

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let shots = [];
  let shotIndex = 0;
  const webpOk = document.createElement("canvas").toDataURL("image/webp").indexOf("data:image/webp") === 0;

  function altText(img) {
    if (!img) return "";
    const es = document.documentElement.lang === "es";
    return img.getAttribute(es ? "data-alt-es" : "data-alt-en") || img.alt || "";
  }

  function syncAlts() {
    const es = document.documentElement.lang === "es";
    document.querySelectorAll("img[data-alt-en]").forEach((img) => {
      const text = altText(img);
      img.alt = text;
      const button = img.closest(".shot-open");
      if (button) button.setAttribute("aria-label", (es ? "Ampliar: " : "Enlarge: ") + text);
    });
    if (lightbox && lightbox.open) showShot(shotIndex);
  }

  function showShot(index) {
    if (!shots.length || !lightboxImg) return;
    shotIndex = (index + shots.length) % shots.length;
    const button = shots[shotIndex];
    const img = button.querySelector("img");
    const source = button.querySelector("source");
    const text = altText(img);
    const webp = source ? source.getAttribute("srcset") : "";
    lightboxImg.src = webpOk && webp ? webp : img.getAttribute("src");
    lightboxImg.alt = text;
    if (lightboxCaption) lightboxCaption.textContent = text;
  }

  document.querySelectorAll(".shot-open").forEach((button) => {
    button.addEventListener("click", () => {
      const project = button.closest(".project") || document;
      shots = [...project.querySelectorAll(".shot-open")];
      showShot(shots.indexOf(button));
      if (lightbox && !lightbox.open) lightbox.showModal();
    });
  });

  if (lightbox) {
    lightbox.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
    lightbox.querySelector(".lightbox-prev")?.addEventListener("click", () => showShot(shotIndex - 1));
    lightbox.querySelector(".lightbox-next")?.addEventListener("click", () => showShot(shotIndex + 1));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
  }

  let saved = "en";
  try {
    saved = localStorage.getItem("ashenthread_lang") || document.documentElement.lang || "en";
  } catch (error) {
    saved = document.documentElement.lang || "en";
  }
  applyLang(saved);
})();
