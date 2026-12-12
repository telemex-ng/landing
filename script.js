/* ==========================================================================
   Telemex Enterprise HMIS Platform — Client Interactions & Scroll Motion
   ========================================================================== */

(function () {
  "use strict";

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
        if (id === activeId) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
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
  const menuClose = document.getElementById("mobile-menu-close");

  if (menuBtn && navDrawer) {
    const closeDrawer = () => {
      menuBtn.setAttribute("aria-expanded", "false");
      navDrawer.hidden = true;
      document.body.classList.remove("menu-open");
      menuBtn.setAttribute("aria-label", "Open navigation menu");
    };

    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      navDrawer.hidden = isOpen;
      document.body.classList.toggle("menu-open", !isOpen);
      menuBtn.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    });

    menuClose?.addEventListener("click", () => { closeDrawer(); menuBtn.focus(); });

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

  // 4. "How Telemex works" accordion
  const accordionItems = document.querySelectorAll("#platform-accordion .accordion-item");
  const accordionImage = document.getElementById("platform-accordion-image");
  const platformGrid = document.querySelector(".platform-grid");
  const visual = accordionImage?.closest(".platform-visual-col");
  const splitLayout = window.matchMedia("(min-width: 1024px)");

  function positionVisual() {
    if (!visual) return;
    const panel = platformGrid.querySelector(".is-open .accordion-panel-inner");
    if (splitLayout.matches) platformGrid.append(visual);
    else panel.append(visual);
  }

  positionVisual();
  splitLayout.addEventListener("change", positionVisual);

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
      });

      if (accordionImage) {
        accordionImage.alt = item.dataset.alt;
        accordionImage.src = item.dataset.image;
        positionVisual();
      }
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

  // Scroll the archive files out of their folder, one at a time.
  // Without motion support the semantic card grid remains fully expanded.
  const fileMotion = window.matchMedia(
    "(min-width: 768px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)"
  );
  const folders = Array.from(document.querySelectorAll(".workspace-group"));
  const fileTracks = folders.map((folder) => {
    const track = document.createElement("div");
    folder.before(track);
    track.append(folder);
    const cards = Array.from(folder.querySelectorAll(".desk-card"));
    const pocket = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    pocket.setAttribute("class", "folder-pocket");
    pocket.setAttribute("viewBox", "0 0 600 144");
    pocket.setAttribute("preserveAspectRatio", "none");
    pocket.setAttribute("aria-hidden", "true");
    pocket.setAttribute("focusable", "false");
    // Die-cut opening, folded side gussets and a pressed bottom seam.
    pocket.innerHTML = `
      <path class="folder-pocket-body" d="M12 8H174C194 8 196 28 222 28H378C404 28 406 8 426 8H588Q599 8 599 20V128Q599 143 584 143H16Q1 143 1 128V20Q1 8 12 8Z"/>
      <path class="folder-pocket-fold" d="M2 24 18 46V125L7 136Q1 133 1 124ZM598 24 582 46V125L593 136Q599 133 599 124Z"/>
      <path class="folder-pocket-rim" d="M12 10H174C194 10 196 30 222 30H378C404 30 406 10 426 10H588"/>
      <path class="folder-pocket-seam" d="M18 48V125Q18 130 24 130H576Q582 130 582 125V48M26 136H574"/>`;
    folder.querySelector(".workspace-cards").append(pocket);
    cards.forEach((card, index) => {
      card.style.setProperty("--file-index", index);
      card.style.setProperty("--file-order", index + 1);
    });
    return { track, folder, cards };
  });
  const clamp = (value) => Math.max(0, Math.min(1, value));
  let fileFrame = null;
  const updateFiles = () => {
    fileFrame = null;
    if (!fileMotion.matches) return;
    fileTracks.forEach(({ track, folder, cards }) => {
      const rect = track.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(folder).top);
      const travel = Math.max(1, track.offsetHeight - folder.offsetHeight);
      const progress = clamp((stickyTop - rect.top) / travel);
      cards.forEach((card, index) => {
        // Each file finishes rising before the next begins.
        const phase = clamp(progress * cards.length - index);
        const eased = phase * phase * (3 - 2 * phase);
        const restingY = 176 + index * 20;
        const raisedY = -16 + index * 3;
        card.style.setProperty("--file-y", `${restingY + (raisedY - restingY) * eased}px`);
        card.style.setProperty("--file-angle", `${(1 - eased) * (index % 2 ? 1 : -1)}deg`);
      });
    });
  };
  const queueFiles = () => {
    if (fileFrame === null) fileFrame = requestAnimationFrame(updateFiles);
  };
  const syncFileMotion = () => {
    fileTracks.forEach(({ track }) => track.classList.toggle("file-scroll-track", fileMotion.matches));
    queueFiles();
  };
  window.addEventListener("scroll", queueFiles, { passive: true });
  window.addEventListener("resize", queueFiles);
  fileMotion.addEventListener("change", syncFileMotion);
  syncFileMotion();

})();
