(function () {
  "use strict";

  const body = document.body;

  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const STORAGE_KEY = "sam-portfolio-theme";

  /* ---------- Theme: Dark / Light ---------- */

  function applyTheme(theme) {
    body.setAttribute("data-theme", theme);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // Storage may be unavailable.
    }
  }

  function getPreferredTheme() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY);

      if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
      }
    } catch (error) {
      // Continue with system preference.
    }

    const prefersLight =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches;

    return prefersLight ? "light" : "dark";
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

    const isOpen = mainNav.classList.toggle("is-open");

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

      // Update active filter.
      filterButtons.forEach(function (item) {
        item.classList.remove("is-active");
      });

      button.classList.add("is-active");

      // Filter portfolio cards.
      portfolioCards.forEach(function (card) {
        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.classList.toggle("is-hidden", !shouldShow);

        if (shouldShow) {
          card.classList.add("is-visible");
        }
      });
    });
  });


  /* ---------- Scroll Reveal ---------- */

  const revealElements = document.querySelectorAll(
    ".section-block, .service-card, .portfolio-card, .process-item"
  );

  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      function (entries, currentObserver) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(function (element) {
      observer.observe(element);
    });

  } else {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }


  /* ---------- Dynamic Footer Year ---------- */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Intl.NumberFormat("fa-IR").format(
      new Date().getFullYear()
    );
  }


  /* ---------- Enable JavaScript Styles ---------- */

  document.documentElement.classList.add("js");

})();
