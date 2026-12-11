/* ==========================================================================
   Telemex Enterprise HMIS Platform — Client Interactions & Scroll Motion
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Glassmorphic header scroll state + active section nav tracking
  const header = document.querySelector(".site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));

  if (header) {
    const syncHeaderScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    syncHeaderScroll();
    window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  }

  if (navLinks.length > 0 && "IntersectionObserver" in window) {
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("href").slice(1);
        const el = document.getElementById(id);
        return el ? { id, el, link } : null;
      })
      .filter(Boolean);

    const setActiveLink = (activeId) => {
      sections.forEach(({ id, link }) => {
        link.classList.toggle("is-active", id === activeId);
      });
    };

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveLink("");
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach(({ el }) => navObserver.observe(el));
  }

  // 2. Mobile navigation drawer toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navDrawer = document.getElementById("mobile-nav-drawer");

  if (menuBtn && navDrawer) {
    const closeDrawer = () => {
      menuBtn.setAttribute("aria-expanded", "false");
      navDrawer.hidden = true;
    };

    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      navDrawer.hidden = isOpen;
    });

    navDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !navDrawer.hidden) {
        closeDrawer();
        menuBtn.focus();
      }
    });
  }

  // 3. Scroll-triggered staggered reveals (progressive enhancement)
  if (!reducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("has-motion");

    const assignStagger = (selector, modulo) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.setAttribute("data-reveal", "");
        if (modulo > 1) {
          el.style.setProperty("--stagger", String(idx % modulo));
        }
      });
    };

    assignStagger(".section-head", 1);
    assignStagger(".platform-visual-col", 1);
    assignStagger(".accordion-item", 4);
    assignStagger(".workspace-group", 1);
    assignStagger(".desk-card", 4);
    assignStagger(".pkg-card", 4);
    assignStagger(".gov-card", 2);
    assignStagger(".faq-item", 6);
    assignStagger(".cta-card", 1);

    const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // 4. "How Telemex works" accordion + smooth paired image cross-fade
  const accordionItems = document.querySelectorAll("#platform-accordion .accordion-item");
  const accordionImage = document.getElementById("platform-accordion-image");
  let swapTimer = null;

  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";
      if (isOpen) return;

      accordionItems.forEach((other) => {
        const otherTrigger = other.querySelector(".accordion-trigger");
        const otherIcon = other.querySelector(".accordion-icon");
        const otherPanel = other.querySelector(".accordion-panel");
        const active = other === item;

        other.setAttribute("data-open", active ? "true" : "false");
        other.classList.toggle("is-open", active);
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", active ? "true" : "false");
        if (otherIcon) otherIcon.textContent = active ? "−" : "+";
        if (otherPanel) otherPanel.inert = !active;

        if (active && accordionImage) {
          const nextSrc = other.getAttribute("data-image");
          const nextAlt = other.getAttribute("data-alt");
          if (nextSrc && accordionImage.getAttribute("src") !== nextSrc) {
            if (swapTimer) clearTimeout(swapTimer);
            accordionImage.classList.add("is-swapping");
            swapTimer = setTimeout(() => {
              accordionImage.setAttribute("src", nextSrc);
              if (nextAlt) accordionImage.setAttribute("alt", nextAlt);
              accordionImage.classList.remove("is-swapping");
            }, 140);
          } else if (nextAlt) {
            accordionImage.setAttribute("alt", nextAlt);
          }
        }
      });
    });
  });

  // 5. FAQ smooth accordion
  const faqItems = document.querySelectorAll("#faq-accordion .faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const icon = item.querySelector(".faq-icon");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";
      const nextOpen = !isOpen;
      item.setAttribute("data-open", nextOpen ? "true" : "false");
      item.classList.toggle("is-open", nextOpen);
      trigger.setAttribute("aria-expanded", nextOpen ? "true" : "false");
      panel.inert = !nextOpen;
      if (icon) icon.textContent = nextOpen ? "−" : "+";
    });
  });

})();
