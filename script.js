/**
 * Privacy policy page interactions
 * - Highlight active section in the table of contents
 * - Set current year in footer
 */

(() => {
  "use strict";

  // ---------- Footer year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ---------- Active TOC link on scroll ----------
  const sections = Array.from(document.querySelectorAll(".policy-section[id]"));
  const tocLinks = Array.from(document.querySelectorAll(".toc__link[href^='#']"));

  if (sections.length === 0 || tocLinks.length === 0) return;

  const setActive = () => {
    const offset = 120;
    let currentId = sections[0].id;

    for (const section of sections) {
      const top = section.offsetTop - offset;
      if (window.scrollY >= top) {
        currentId = section.id;
      }
    }

    // If near bottom, activate last section
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
      currentId = sections[sections.length - 1].id;
    }

    tocLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", setActive, { passive: true });
  window.addEventListener("load", setActive);
  setActive();

  // ---------- Smooth scroll for in-page links (with header offset) ----------
  document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const header = document.querySelector(".site-header");
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

      window.scrollTo({
        top: Math.max(top, 0),
        behavior: "smooth",
      });

      // Update hash without jump
      history.pushState(null, "", targetId);
    });
  });
})();
