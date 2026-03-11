/**
 * main.js -- navigation behavior for kiran.thebeakers.com
 * - mobile hamburger menu toggle
 * - close mobile menu on link click
 * - intersection observer for active nav link highlighting
 */

(function () {
  "use strict";

  // -- mobile hamburger toggle --
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const hamburgerIcon = document.getElementById("hamburger-icon");
  const closeIcon = document.getElementById("close-icon");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = !navMenu.classList.contains("hidden");
      navMenu.classList.toggle("hidden");
      // swap icons
      if (hamburgerIcon && closeIcon) {
        hamburgerIcon.classList.toggle("hidden");
        closeIcon.classList.toggle("hidden");
      }
    });
  }

  // -- close mobile menu when a nav link is clicked --
  const mobileLinks = navMenu ? navMenu.querySelectorAll("a") : [];
  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.add("hidden");
      if (hamburgerIcon && closeIcon) {
        hamburgerIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
      }
    });
  });

  // -- intersection observer for active section highlighting --
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  if (sections.length > 0 && navLinks.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            // remove active state from all links
            navLinks.forEach(function (link) {
              link.classList.remove("text-primary-900", "font-normal");
            });
            // add active state to matching links
            navLinks.forEach(function (link) {
              if (link.getAttribute("href") === "#" + id) {
                link.classList.add("text-primary-900", "font-normal");
              }
            });
          }
        });
      },
      {
        // trigger when section is near the top of viewport
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
