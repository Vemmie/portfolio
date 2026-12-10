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

  // Active section highlight in sidebar nav
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".side-nav .nav-link");

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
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