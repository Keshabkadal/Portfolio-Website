
// =========================================
// KESHAB KADAL - PORTFOLIO JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // THEME TOGGLE (DARK / LIGHT MODE)
  // =========================================

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle
    ? themeToggle.querySelector("i")
    : null;

  const rootElement = document.documentElement;

  let savedTheme = "dark";

  try {
    const storedTheme = localStorage.getItem("keshab-theme");

    if (storedTheme === "light" || storedTheme === "dark") {
      savedTheme = storedTheme;
    }
  } catch (error) {
    console.warn("Theme preference could not be loaded.");
  }

  function applyTheme(theme) {
    rootElement.setAttribute("data-theme", theme);

    if (themeIcon) {
      themeIcon.className =
        theme === "light" ? "fas fa-sun" : "fas fa-moon";
    }

    if (themeToggle) {
      const nextTheme = theme === "light" ? "dark" : "light";

      themeToggle.setAttribute(
        "aria-label",
        `Switch to ${nextTheme} theme`
      );

      themeToggle.setAttribute(
        "title",
        `Switch to ${nextTheme} theme`
      );
    }
  }

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme =
        rootElement.getAttribute("data-theme") || "dark";

      const newTheme =
        currentTheme === "dark" ? "light" : "dark";

      applyTheme(newTheme);

      try {
        localStorage.setItem("keshab-theme", newTheme);
      } catch (error) {
        console.warn("Theme preference could not be saved.");
      }
    });
  }


  // =========================================
  // MOBILE NAVIGATION
  // =========================================

  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    if (!menuToggle || !navMenu) return;

    navMenu.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  }

  if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

      menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    // Close menu after clicking any navigation link
    navLinks.forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });
  }


  // =========================================
  // STICKY NAVBAR
  // =========================================

  const header = document.getElementById("header");

  function handleScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 30);
    }
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  handleScroll();


  // =========================================
  // TYPING ANIMATION
  // =========================================

  const typingElement = document.getElementById("typing-text");

  if (typingElement) {

    const roles = [
      "Web Developer",
      "Frontend Developer",
      "Backend Developer",
      "Technology Enthusiast"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        characterIndex++;

        typingElement.textContent =
          currentRole.substring(0, characterIndex);

        if (characterIndex === currentRole.length) {
          deleting = true;
          setTimeout(typeEffect, 1500);
          return;
        }

      } else {
        characterIndex--;

        typingElement.textContent =
          currentRole.substring(0, characterIndex);

        if (characterIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(typeEffect, deleting ? 45 : 90);
    }

    typeEffect();
  }


  // =========================================
  // SCROLL REVEAL
  // =========================================

  const revealElements = document.querySelectorAll(".reveal");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  } else {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  }


  // =========================================
  // ACTIVE NAVIGATION HIGHLIGHT
  // SUPPORTS HOMEPAGE AND BLOG PAGES
  // =========================================

  function updateActiveNavigation(sectionId = "") {

    const currentPath = window.location.pathname;

    navLinks.forEach(link => {

      const linkUrl = new URL(link.href, window.location.origin);

      let isActive = false;

      // Blog page and individual blog articles
      if (
        linkUrl.pathname === "/blog" &&
        currentPath.startsWith("/blog")
      ) {
        isActive = true;
      }

      // Homepage section links
      else if (
        currentPath === "/" &&
        linkUrl.pathname === "/" &&
        linkUrl.hash === `#${sectionId}`
      ) {
        isActive = true;
      }

      link.classList.toggle("active", isActive);
    });
  }

  // Highlight Blog when visiting a blog page
  if (window.location.pathname.startsWith("/blog")) {
    updateActiveNavigation();
  }

  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            updateActiveNavigation(entry.target.id);
          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }


  // =========================================
  // CURRENT YEAR
  // =========================================

  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =========================================
  // CONTACT FORM VALIDATION
  // =========================================

  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (contactForm && feedback) {

    contactForm.addEventListener("submit", event => {

      if (!contactForm.checkValidity()) {
        event.preventDefault();
        contactForm.reportValidity();
        return;
      }

      feedback.textContent =
        "Your form is being submitted. Message delivery will be confirmed by the server.";
    });
  }

});
