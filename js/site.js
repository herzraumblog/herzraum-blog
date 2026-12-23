(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".sr-only").textContent = open ? "Menü schließen" : "Menü öffnen";
    };

    toggle.addEventListener("click", () => {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  const pills = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  const empty = document.querySelector(".empty-filter");

  if (pills.length && cards.length) {
    const applyFilter = (value) => {
      let visible = 0;
      cards.forEach((card) => {
        const match = value === "alle" || card.dataset.category === value;
        card.hidden = !match;
        if (match) visible += 1;
      });
      pills.forEach((pill) => {
        pill.setAttribute("aria-pressed", String(pill.dataset.filter === value));
      });
      if (empty) empty.classList.toggle("is-visible", visible === 0);
    };

    pills.forEach((pill) => {
      pill.addEventListener("click", () => applyFilter(pill.dataset.filter));
    });
  }
})();
