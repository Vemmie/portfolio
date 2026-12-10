document.addEventListener("DOMContentLoaded", () => {
  // Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Typing & backspacing role loop
  const typedEl = document.getElementById("typedRole");
  if (typedEl) {
    const roles = ["Software Engineer", "Systems Engineer", "Data Engineer"];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    const step = () => {
      const current = roles[roleIdx];
      typedEl.textContent = current.slice(0, charIdx);

      let delay = deleting ? 45 : 95;

      if (!deleting && charIdx === current.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 320;
      }

      charIdx += deleting ? -1 : 1;
      window.setTimeout(step, delay);
    };

    window.setTimeout(step, 1600);
  }

  // Active section highlight in sidebar nav (click-safe + bottom-of-page fallback)
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = document.querySelectorAll(".side-nav .nav-link");
  const sectionJumpLinks = document.querySelectorAll('.side-nav .nav-link, .ls-output a[href^="#"]');

  if (sections.length && navLinks.length) {
    let lockedId = null;
    let isProgrammaticScroll = false;
    let settledScrollY = window.scrollY;
    let settleTimer = null;

    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    };

    const finishProgrammaticScroll = () => {
      isProgrammaticScroll = false;
      settledScrollY = window.scrollY;
    };

    const scheduleProgrammaticSettle = (delayMs) => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(finishProgrammaticScroll, delayMs);
    };

    const releaseClickLock = () => {
      if (!lockedId) return;
      lockedId = null;
      isProgrammaticScroll = false;
      window.clearTimeout(settleTimer);
    };

    sectionJumpLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        const targetId = href.slice(1);
        if (!sections.some((section) => section.id === targetId)) return;

        lockedId = targetId;
        isProgrammaticScroll = true;
        setActiveLink(targetId);
        scheduleProgrammaticSettle(900);
      });
    });

    const updateActiveSection = () => {
      if (lockedId) {
        if (isProgrammaticScroll) {
          scheduleProgrammaticSettle(150);
          setActiveLink(lockedId);
          return;
        }
        if (Math.abs(window.scrollY - settledScrollY) <= 4) {
          setActiveLink(lockedId);
          return;
        }
        lockedId = null;
      }

      if (window.scrollY <= 2) {
        setActiveLink(sections[0].id);
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActiveLink(sections[sections.length - 1].id);
        return;
      }

      const scrollPaddingTop =
        parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const triggerY = Math.max(window.innerHeight * 0.42, scrollPaddingTop + 24);
      const funTriggerY = Math.max(window.innerHeight * 0.62, triggerY);
      const lastSectionId = sections[sections.length - 1].id;

      let activeId = sections[0].id;
      for (const section of sections) {
        if (section.id === lastSectionId) continue;
        const threshold = section.id === "fun" ? funTriggerY : triggerY;
        if (section.getBoundingClientRect().top <= threshold) {
          activeId = section.id;
        }
      }

      setActiveLink(activeId);
    };

    let ticking = false;
    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
      }
    };

    window.addEventListener("wheel", releaseClickLock, { passive: true });
    window.addEventListener("touchstart", releaseClickLock, { passive: true });
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    updateActiveSection();
  }

  // Graceful FT monogram fallback if local portrait image is missing
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "portrait-fallback";
      fallback.textContent = img.dataset.fallback;
      img.replaceWith(fallback);
    });
  });
});