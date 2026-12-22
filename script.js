/**
 * Portfolio - interactions
 * - Navigation mobile
 * - Header sticky
 * - Lien actif au scroll
 * - Effet "machine à écrire"
 * - Apparition des éléments au scroll
 * - Formulaire de contact (mailto)
 */

(() => {
  "use strict";

  // ---------- Header scroll ----------
  const header = document.getElementById("header");
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  // ---------- Mobile nav ----------
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");

  const closeMenu = () => {
    if (!toggle || !menu) return;
    menu.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
  };

  const openMenu = () => {
    if (!toggle || !menu) return;
    menu.classList.add("open");
    toggle.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fermer le menu");
  };

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.contains("open");
      if (isOpen) closeMenu();
      else openMenu();
    });

    // Close when clicking a nav link
    menu.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });

    // Reset menu state when resizing to desktop
    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 820) {
          closeMenu();
        }
      }, 100);
    });
  }

  // ---------- Active nav link on scroll ----------
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav__link[href^='#']"));

  const setActiveLink = () => {
    const offset = 140;
    let currentId = "";

    for (const section of sections) {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.id;
        break;
      }
    }

    // If we're near the bottom of the page, activate the last section (contact)
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
      const last = sections[sections.length - 1];
      if (last) currentId = last.id;
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
    });
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  window.addEventListener("load", setActiveLink);
  setActiveLink();

  // ---------- Typed text effect ----------
  const typedEl = document.getElementById("typed-text");
  const words = ["Full-Stack", "Web", "Mobile", "Backend"];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    if (!typedEl) return;

    const current = words[wordIndex];
    if (!deleting) {
      charIndex += 1;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, 1700);
        return;
      }
      setTimeout(type, 90);
    } else {
      charIndex -= 1;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 350);
        return;
      }
      setTimeout(type, 45);
    }
  };

  // Respect reduced motion
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typedEl) {
    if (prefersReduced.matches) {
      typedEl.textContent = words[0];
    } else {
      setTimeout(type, 500);
    }
  }

  // ---------- Reveal on scroll ----------
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  const showAll = () => {
    revealElements.forEach((el) => el.classList.add("visible"));
  };

  if (prefersReduced.matches) {
    showAll();
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    showAll();
  }

  // ---------- Contact form (mailto) ----------
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = (document.getElementById("name")?.value || "").trim();
      const email = (document.getElementById("email")?.value || "").trim();
      const message = (document.getElementById("message")?.value || "").trim();

      if (!name || !email || !message) {
        if (note) {
          note.textContent = "Merci de remplir tous les champs.";
          note.className = "form-note error";
        }
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        if (note) {
          note.textContent = "Veuillez entrer une adresse email valide.";
          note.className = "form-note error";
        }
        return;
      }

      // ----- À PERSONNALISER -----
      // Remplace cette adresse par ton adresse email réelle.
      const destination = "ton.email@example.com";
      // ---------------------------

      const subject = encodeURIComponent(`Contact portfolio - ${name}`);
      const body = encodeURIComponent(
        `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      if (destination === "ton.email@example.com") {
        if (note) {
          note.textContent =
            "Formulaire prêt ! Remplace l'adresse email dans index.html et script.js pour recevoir les messages.";
          note.className = "form-note error";
        }
        return;
      }

      window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;

      if (note) {
        note.textContent = "Votre client mail va s'ouvrir pour envoyer le message.";
        note.className = "form-note success";
      }
      form.reset();
    });
  }

  // ---------- Footer year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
