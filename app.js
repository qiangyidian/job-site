(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sticky header ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- reveal on scroll ---------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (!reduceMotion && "IntersectionObserver" in window) {
    const groups = new Map();
    revealItems.forEach((el) => {
      const parent = el.parentElement || document.body;
      const index = groups.get(parent) || 0;
      groups.set(parent, index + 1);
      el.style.transitionDelay = `${Math.min(index * 55, 330)}ms`;
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("in"));
  }

  /* ---------- active nav ---------- */
  const navLinks = Array.from(document.querySelectorAll(".nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((section) => activeObserver.observe(section));
  }

  /* ---------- lightbox ---------- */
  const dialog = document.getElementById("lightbox");
  const dialogImg = document.getElementById("lightbox-img");
  const dialogCaption = document.getElementById("lightbox-caption");
  const closeButton = document.getElementById("lightbox-close");
  const shots = Array.from(document.querySelectorAll("[data-full]"));
  let lastTrigger = null;

  const closeLightbox = () => {
    if (dialog.open) dialog.close();
  };

  shots.forEach((shot) => {
    shot.addEventListener("click", () => {
      const src = shot.getAttribute("data-full");
      if (!src) return;
      lastTrigger = shot;
      const caption = shot.getAttribute("data-caption") || "";
      const thumb = shot.querySelector("img");
      dialogImg.src = src;
      dialogImg.alt = thumb ? thumb.alt : caption;
      dialogCaption.textContent = caption;
      document.body.classList.add("lb-open");
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeLightbox();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("lb-open");
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  });

  /* ---------- copy email ---------- */
  const copyButton = document.getElementById("copy-email");
  const email = "qiangi2@163.com";

  const fallbackCopy = (text) => {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(field);
    }
  };

  if (copyButton) {
    const label = copyButton.querySelector(".copy-label");
    let timer = null;

    copyButton.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          fallbackCopy(email);
        }
        label.textContent = "已复制 ✓";
        copyButton.classList.add("is-copied");
      } catch {
        label.textContent = email;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        label.textContent = "复制邮箱";
        copyButton.classList.remove("is-copied");
      }, 1800);
    });
  }

  /* ---------- footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
