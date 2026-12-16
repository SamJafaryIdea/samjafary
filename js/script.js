
(function () {
  "use strict";

  const body = document.body;

  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const STORAGE_KEY = "sam-portfolio-theme";

  /* ---------- Theme ---------- */

  function getPreferredTheme() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY);

      if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
      }
    } catch (error) {
      // Storage may be unavailable.
    }

    return "dark";
  }

  function applyTheme(theme) {
    body.setAttribute("data-theme", theme);

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
          ? "تغییر به حالت روشن"
          : "تغییر به حالت تاریک"
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // Continue without saving.
    }
  }

  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const currentTheme = body.getAttribute("data-theme");

      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  /* ---------- Mobile Navigation ---------- */

  function closeMenu() {
    if (!mainNav || !menuToggle) return;

    mainNav.classList.remove("is-open");
    menuToggle.classList.remove("is-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "باز کردن منو");
  }

  function toggleMenu() {
    if (!mainNav || !menuToggle) return;

    const isOpen = !mainNav.classList.contains("is-open");

    mainNav.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "بستن منو" : "باز کردن منو"
    );
  }

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", toggleMenu);

    mainNav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", function (event) {
      const clickedInsideMenu =
        mainNav.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) {
        closeMenu();
      }
    });

  }

  /* ---------- Portfolio Filters ---------- */

  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");

  filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(function (item) {

        const isActive = item === button;

        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));

      });

      portfolioCards.forEach(function (card) {

        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.classList.toggle("is-hidden", !shouldShow);

      });

    });

  });

  
/* =================================
   SCROLL REVEAL SYSTEM
================================= */

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {

  const revealElements = document.querySelectorAll(
    ".about-grid > div, .section-head, " +
    ".service-card, .portfolio-card, " +
    ".contact-inner, .contact-link"
  );

  document.body.classList.add("motion-ready");

  revealElements.forEach(function (element) {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {

        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px"
      }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });

  }
}

  
/* =================================
   SCROLL PROGRESS BAR
================================= */

const progressBar = document.createElement("div");

progressBar.className = "scroll-progress";
progressBar.setAttribute("aria-hidden", "true");

document.body.appendChild(progressBar);

let progressTicking = false;

function updateScrollProgress() {

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? window.scrollY / scrollableHeight
    : 0;

  progressBar.style.transform =
    `scaleX(${Math.min(1, Math.max(0, progress))})`;

  progressTicking = false;
}

window.addEventListener("scroll", function () {

  if (!progressTicking) {
    window.requestAnimationFrame(updateScrollProgress);
    progressTicking = true;
  }

}, { passive: true });

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();



  /* ---------- Dynamic Footer Year ---------- */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Intl.NumberFormat("fa-IR").format(
      new Date().getFullYear()
    );
  }

})();
