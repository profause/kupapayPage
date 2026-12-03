/* KupaPay landing page — small progressive enhancements */
(function () {
  "use strict";

  /* ---------- Header state on scroll ---------- */
  var header = document.querySelector(".site-header");

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      links.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !links.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setMenu(false);
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var items = document.querySelectorAll("[data-reveal]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Legal page table of contents ---------- */
  var tocLinks = document.querySelectorAll(".toc a[href^='#']");
  var sections = document.querySelectorAll(".legal section[id]");

  if (tocLinks.length && sections.length) {
    var suppressUntil = 0;

    var setActiveSection = function () {
      var marker = 130;
      var current = sections[0];

      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= marker) current = section;
      });

      tocLinks.forEach(function (link) {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === "#" + current.id
        );
      });
    };

    setActiveSection();
    window.addEventListener("scroll", setActiveSection, { passive: true });

    tocLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        tocLinks.forEach(function (other) {
          other.classList.toggle("is-active", other === link);
        });
        suppressUntil = Date.now() + 900;
      });
    });

    window.addEventListener("scrollend", function () {
      if (Date.now() >= suppressUntil) setActiveSection();
    });

    window.addEventListener("load", setActiveSection);
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
