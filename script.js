(function () {
  "use strict";

  /* ---------- Dark / light theme toggle ---------- */
  var root = document.documentElement;
  var toggleBtn = document.getElementById("themeToggle");
  var STORAGE_KEY = "cop4813-theme";

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (toggleBtn) {
        toggleBtn.textContent = "Light Mode";
        toggleBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      root.removeAttribute("data-theme");
      if (toggleBtn) {
        toggleBtn.textContent = "Dark Mode";
        toggleBtn.setAttribute("aria-pressed", "false");
      }
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    /* localStorage unavailable; fall back to system preference below */
  }

  if (saved) {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var isDark = root.getAttribute("data-theme") === "dark";
      var next = isDark ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        /* ignore; theme just won't persist across visits */
      }
    });
  }

  /* ---------- Mobile menu (Assignment 10) ----------
     On small screens the nav collapses behind a "Menu" button.
     A tap on a touchscreen and a click with a mouse both open it:
     touchend handles the tap right away, then preventDefault() stops
     the browser from firing a second, synthetic click afterward. */
  var nav = document.querySelector("nav.main-nav");
  var menuBtn = document.getElementById("menuToggle");

  if (nav && menuBtn) {
    nav.classList.add("js-collapsible");

    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
    };

    var toggleMenu = function () {
      setMenu(!nav.classList.contains("open"));
    };

    menuBtn.addEventListener("touchend", function (e) {
      e.preventDefault();
      toggleMenu();
    });

    menuBtn.addEventListener("click", toggleMenu);

    /* Close the menu when tapping or clicking anywhere outside it */
    var closeIfOutside = function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target)) {
        setMenu(false);
      }
    };
    document.addEventListener("touchstart", closeIfOutside, { passive: true });
    document.addEventListener("click", closeIfOutside);

    /* Escape closes it and returns focus to the button (keyboard users) */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    /* Reset if the screen is rotated or resized up to desktop width */
    if (window.matchMedia) {
      var wide = window.matchMedia("(min-width: 40.0625rem)");
      var onWidth = function () {
        if (wide.matches) setMenu(false);
      };
      if (wide.addEventListener) wide.addEventListener("change", onWidth);
    }
  }

  /* ---------- Back-to-top button ---------- */
  var backBtn = document.getElementById("backToTop");
  if (backBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        backBtn.classList.add("visible");
      } else {
        backBtn.classList.remove("visible");
      }
    }, { passive: true });
    backBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
