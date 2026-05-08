(function () {
  function buildNav() {
    const nav = document.querySelector(".nav");
    const brand = nav && nav.querySelector(".brand");
    if (!nav || !brand) return;
    [...nav.children].forEach((node) => {
      if (node !== brand) node.remove();
    });
    const inSubdir = /\/(models|awards)\//.test(window.location.pathname);
    const root = inSubdir ? "../" : "";
    const createHref = (path, params) => {
      const href = `${root}${path}`;
      if (!params) return href;
      const query = new URLSearchParams(params).toString();
      return query ? `${href}?${query}` : href;
    };
    const vehicleGroups = [
      {
        label: "Sedans",
        links: [
          { label: "K4", href: `${root}models/k4.html`, terms: "sedans sedan k4 compact" },
          { label: "K5", href: `${root}models/k5.html`, terms: "sedans sedan k5 midsize" }
        ]
      },
      {
        label: "SUVs",
        links: [
          { label: "Seltos", href: `${root}models/seltos.html`, terms: "suvs suv seltos crossover" },
          { label: "Sportage", href: `${root}models/sportage.html`, terms: "suvs suv sportage" },
          { label: "Sorento", href: `${root}models/sorento.html`, terms: "suvs suv sorento 3-row" },
          { label: "Telluride", href: `${root}models/telluride.html`, terms: "suvs suv telluride 3-row" }
        ]
      },
      {
        label: "Hybrids & EVs",
        links: [
          { label: "Sportage Hybrid", href: `${root}models/sportage-hybrid.html`, terms: "hybrids evs hybrid electric sportage hybrid" },
          { label: "Sorento Hybrid", href: `${root}models/sorento-hybrid.html`, terms: "hybrids evs hybrid electric sorento hybrid" },
          { label: "Telluride Hybrid", href: `${root}models/telluride-hybrid.html`, terms: "hybrids evs hybrid electric telluride hybrid" },
          { label: "Niro", href: createHref("index.html", { search: "Niro" }) + "#modelGrid", terms: "hybrids evs hybrid electric niro niro hybrid niro plug-in niro ev" },
          { label: "EV6", href: `${root}models/ev6.html`, terms: "hybrids evs hybrid electric ev6" },
          { label: "EV9", href: `${root}models/ev9.html`, terms: "hybrids evs hybrid electric ev9" }
        ]
      },
      {
        label: "Minivans",
        links: [
          { label: "Carnival", href: `${root}models/carnival.html`, terms: "minivans minivan mpv carnival" },
          { label: "Carnival Hybrid", href: `${root}models/carnival-hybrid.html`, terms: "minivans minivan mpv carnival hybrid" }
        ]
      }
    ];
    const accoladeGroups = [
      {
        label: "Safety Awards",
        links: [
          { label: "IIHS", href: `${root}awards/iihs.html`, terms: "safety awards iihs crash top safety pick" },
          { label: "NHTSA", href: `${root}awards/nhtsa.html`, terms: "safety awards nhtsa safety ratings" }
        ]
      },
      {
        label: "Reviews & Rankings",
        links: [
          { label: "Cars.com", href: `${root}awards/cars-com.html`, terms: "reviews rankings cars.com value rankings" },
          { label: "Car and Driver", href: `${root}awards/car-and-driver.html`, terms: "reviews rankings car and driver editors choice 10best" },
          { label: "U.S. News", href: `${root}awards/us-news.html`, terms: "reviews rankings u.s. news us news best cars" },
          { label: "MotorWeek", href: `${root}awards/motorweek.html`, terms: "reviews rankings motorweek drivers choice" }
        ]
      },
      {
        label: "Quality & Ownership",
        links: [
          { label: "J.D. Power", href: `${root}awards/jd-power.html`, terms: "quality ownership jd power initial quality residual value" }
        ]
      },
      {
        label: "Design Awards",
        links: [
          { label: "Red Dot", href: `${root}awards/red-dot.html`, terms: "design awards red dot design" }
        ]
      }
    ];
    const compareLinks = [
      { label: "Kia vs Toyota", href: createHref("index.html", { search: "Toyota" }) + "#modelGrid", terms: "compare kia vs toyota rav4 camry corolla highlander sienna" },
      { label: "Kia vs Honda", href: createHref("index.html", { search: "Honda" }) + "#modelGrid", terms: "compare kia vs honda civic cr-v pilot accord odyssey" },
      { label: "Kia vs Hyundai", href: createHref("index.html", { search: "Hyundai" }) + "#modelGrid", terms: "compare kia vs hyundai kona santa fe palisade tucson ioniq" },
      { label: "Kia vs Ford", href: createHref("index.html", { search: "Ford" }) + "#modelGrid", terms: "compare kia vs ford escape mustang mach-e" },
      { label: "Compare All Models", href: createHref("index.html", { sort: "awards" }) + "#modelGrid", terms: "compare all models awards lineup all kia" }
    ];
    const renderMobileGroups = (groups, prefix) => groups.map((group, index) => {
      const panelId = `${prefix}-group-${index}`;
      const links = group.links.map((link) => `<a class="mobile-nav-link" href="${link.href}" data-nav-search="${`${group.label} ${link.label} ${link.terms}`.toLowerCase()}">${link.label}</a>`).join("");
      return `<section class="mobile-link-group" data-nav-search="${`${group.label} ${group.links.map((link) => `${link.label} ${link.terms}`).join(" ")}`.toLowerCase()}">
        <button class="mobile-group-toggle" type="button" aria-expanded="false" aria-controls="${panelId}">
          <span>${group.label}</span>
          <span class="chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="mobile-group-panel" id="${panelId}" hidden>
          ${links}
        </div>
      </section>`;
    }).join("");
    const menu = document.createElement("nav");
    menu.className = "nav-menu";
    menu.innerHTML = `
      <div class="nav-desktop">
        <div class="menu-item has-flyout">
          <a href="${root}index.html">Vehicles</a>
          <div class="flyout">
            <a href="${root}models/k4.html">K4</a>
            <a href="${root}models/k5.html">K5</a>
            <a href="${root}models/seltos.html">Seltos</a>
            <div class="flyout-group">
              <button class="submenu-toggle" type="button">Sportage</button>
              <div class="sub-list">
                <a href="${root}models/sportage.html">Gas</a>
                <a href="${root}models/sportage-hybrid.html">Hybrid</a>
                <a href="${root}models/sportage-plug-in.html">Plug-In</a>
              </div>
            </div>
            <div class="flyout-group">
              <button class="submenu-toggle" type="button">Sorento</button>
              <div class="sub-list">
                <a href="${root}models/sorento.html">Gas</a>
                <a href="${root}models/sorento-hybrid.html">Hybrid</a>
                <a href="${root}models/sorento-plug-in.html">Plug-In</a>
              </div>
            </div>
            <a href="${root}models/telluride.html">Telluride</a>
            <a href="${root}models/telluride-hybrid.html">Telluride Hybrid</a>
            <a href="${root}models/carnival.html">Carnival</a>
            <a href="${root}models/carnival-hybrid.html">Carnival Hybrid</a>
            <div class="flyout-group">
              <button class="submenu-toggle" type="button">Niro</button>
              <div class="sub-list">
                <a href="${root}models/niro-hybrid.html">Hybrid</a>
                <a href="${root}models/niro-plug-in.html">Plug-In</a>
                <a href="${root}models/niro-ev.html">EV</a>
              </div>
            </div>
            <a href="${root}models/ev6.html">EV6</a>
            <a href="${root}models/ev9.html">EV9</a>
          </div>
        </div>
        <div class="menu-item has-flyout">
          <a href="${root}index.html">Accolades</a>
          <div class="flyout">
            <a href="${root}awards/cars-com.html">Cars.com</a>
            <a href="${root}awards/car-and-driver.html">Car and Driver</a>
            <a href="${root}awards/iihs.html">IIHS</a>
            <a href="${root}awards/jd-power.html">J.D. Power</a>
            <a href="${root}awards/motorweek.html">MotorWeek</a>
            <a href="${root}awards/red-dot.html">Red Dot</a>
            <a href="${root}awards/us-news.html">U.S. News</a>
          </div>
        </div>
        <a class="menu-link menu-cta" href="https://www.ourismanalexandriakia.com/finance-application.htm" target="_blank" rel="noopener">Credit Application</a>
      </div>
      <div class="nav-mobile">
        <label class="search-wrap nav-search-wrap" for="navSearch">
          <span class="search-icon" aria-hidden="true">⌕</span>
          <input id="navSearch" class="nav-search-input" type="search" placeholder="Search model or award..." aria-label="Search model or award" />
        </label>
        <section class="mobile-menu-section" data-mobile-section="vehicles">
          <button class="mobile-section-toggle" type="button" aria-expanded="true" aria-controls="mobile-section-vehicles">
            <span>Vehicles</span>
            <span class="chevron" aria-hidden="true">⌄</span>
          </button>
          <div class="mobile-section-panel" id="mobile-section-vehicles">
            ${renderMobileGroups(vehicleGroups, "vehicles")}
          </div>
        </section>
        <section class="mobile-menu-section" data-mobile-section="accolades">
          <button class="mobile-section-toggle" type="button" aria-expanded="false" aria-controls="mobile-section-accolades">
            <span>Accolades</span>
            <span class="chevron" aria-hidden="true">⌄</span>
          </button>
          <div class="mobile-section-panel" id="mobile-section-accolades" hidden>
            ${renderMobileGroups(accoladeGroups, "accolades")}
          </div>
        </section>
        <section class="mobile-menu-section" data-mobile-section="compare">
          <button class="mobile-section-toggle" type="button" aria-expanded="false" aria-controls="mobile-section-compare">
            <span>Compare</span>
            <span class="chevron" aria-hidden="true">⌄</span>
          </button>
          <div class="mobile-section-panel" id="mobile-section-compare" hidden>
            <div class="mobile-link-list" data-nav-search="compare kia vs toyota honda hyundai ford compare all models">
              ${compareLinks.map((link) => `<a class="mobile-nav-link" href="${link.href}" data-nav-search="${link.terms.toLowerCase()}">${link.label}</a>`).join("")}
            </div>
          </div>
        </section>
        <section class="mobile-menu-section mobile-tools-section" data-mobile-section="shopping-tools">
          <button class="mobile-section-toggle" type="button" aria-expanded="false" aria-controls="mobile-section-shopping-tools">
            <span>Shopping Tools</span>
            <span class="chevron" aria-hidden="true">⌄</span>
          </button>
          <div class="mobile-section-panel" id="mobile-section-shopping-tools" hidden>
            <div class="mobile-link-list" data-nav-search="shopping tools credit application finance">
              <a class="menu-link menu-cta mobile-menu-cta" href="https://www.ourismanalexandriakia.com/finance-application.htm" target="_blank" rel="noopener" data-nav-search="shopping tools credit application finance">Credit Application</a>
            </div>
          </div>
        </section>
      </div>
    `;
    menu.id = "site-navigation";
    nav.appendChild(menu);
    const navToggle = document.createElement("button");
    navToggle.className = "nav-toggle";
    navToggle.type = "button";
    navToggle.setAttribute("aria-label", "Toggle navigation");
    navToggle.setAttribute("aria-controls", "site-navigation");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.textContent = "☰";
    nav.appendChild(navToggle);

    const setMenuOpen = (isOpen) => {
      menu.classList.toggle("open", isOpen);
      navToggle.textContent = isOpen ? "✕" : "☰";
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.classList.toggle("nav-open", isOpen);
    };

    navToggle.addEventListener("click", () => {
      setMenuOpen(!menu.classList.contains("open"));
    });
    menu.querySelectorAll(".submenu-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.parentElement;
        group.classList.toggle("open");
      });
    });

    const mobileSections = [...menu.querySelectorAll(".mobile-menu-section")];
    const mobileSectionButtons = [...menu.querySelectorAll(".mobile-section-toggle")];
    const mobileGroupButtons = [...menu.querySelectorAll(".mobile-group-toggle")];
    const navSearch = menu.querySelector("#navSearch");

    const setPanelState = (button, panel, expanded) => {
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
      panel.hidden = !expanded;
      const section = button.closest(".mobile-menu-section, .mobile-link-group");
      if (section) section.classList.toggle("open", expanded);
    };

    mobileSectionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        const willOpen = button.getAttribute("aria-expanded") !== "true";
        mobileSectionButtons.forEach((otherButton) => {
          const otherPanel = document.getElementById(otherButton.getAttribute("aria-controls"));
          setPanelState(otherButton, otherPanel, otherButton === button ? willOpen : false);
        });
      });
    });

    mobileGroupButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        const willOpen = button.getAttribute("aria-expanded") !== "true";
        setPanelState(button, panel, willOpen);
      });
    });

    const applyNavSearch = () => {
      const query = (navSearch.value || "").trim().toLowerCase();
      if (!query) {
        mobileSections.forEach((section, index) => {
          section.hidden = false;
          const button = section.querySelector(".mobile-section-toggle");
          const panel = document.getElementById(button.getAttribute("aria-controls"));
          setPanelState(button, panel, index === 0);
          section.querySelectorAll(".mobile-link-group").forEach((group) => {
            group.hidden = false;
            const groupButton = group.querySelector(".mobile-group-toggle");
            const groupPanel = document.getElementById(groupButton.getAttribute("aria-controls"));
            setPanelState(groupButton, groupPanel, false);
          });
          const linkList = section.querySelector(".mobile-link-list");
          if (linkList) linkList.hidden = false;
          section.querySelectorAll(".mobile-nav-link, .mobile-menu-cta").forEach((link) => {
            link.hidden = false;
          });
        });
        return;
      }

      mobileSections.forEach((section) => {
        let sectionHasMatch = false;
        section.querySelectorAll(".mobile-link-group").forEach((group) => {
          let groupHasMatch = false;
          group.querySelectorAll(".mobile-nav-link").forEach((link) => {
            const text = (link.dataset.navSearch || link.textContent || "").toLowerCase();
            const matches = text.includes(query);
            link.hidden = !matches;
            if (matches) groupHasMatch = true;
          });
          group.hidden = !groupHasMatch;
          const groupButton = group.querySelector(".mobile-group-toggle");
          const groupPanel = document.getElementById(groupButton.getAttribute("aria-controls"));
          setPanelState(groupButton, groupPanel, groupHasMatch);
          if (groupHasMatch) sectionHasMatch = true;
        });
        section.querySelectorAll(".mobile-link-list").forEach((list) => {
          let listHasMatch = false;
          list.querySelectorAll(".mobile-nav-link, .mobile-menu-cta").forEach((link) => {
            const text = (link.dataset.navSearch || link.textContent || "").toLowerCase();
            const matches = text.includes(query);
            link.hidden = !matches;
            if (matches) listHasMatch = true;
          });
          list.hidden = !listHasMatch;
          if (listHasMatch) sectionHasMatch = true;
        });
        section.hidden = !sectionHasMatch;
        const button = section.querySelector(".mobile-section-toggle");
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        setPanelState(button, panel, sectionHasMatch);
      });
    };

    if (navSearch) {
      navSearch.addEventListener("input", applyNavSearch);
    }

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setMenuOpen(false);
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setMenuOpen(false);
      }
    });
  }
  buildNav();

  const models = window.KIA_MODELS || [];
  const compareData = window.KIA_COMPARE_DATA || {};
  const bySlug = Object.fromEntries(models.map((m) => [m.slug, m]));
  const imageBySlug = {
    "k4": "../Images/K4.avif",
    "k5": "../Images/k5.avif",
    "niro-hybrid": "../Images/NIRO HYBRID.avif",
    "niro-plug-in": "../Images/NIRO PLUG-IN.avif",
    "niro-ev": "../Images/NIRO EV.avif",
    "seltos": "../Images/SELTOS.avif",
    "sportage": "../Images/SPORTAGE.avif",
    "sportage-plug-in": "../Images/SPORTAGE PLUG IN.avif",
    "sportage-hybrid": "../Images/SPORTAGE HYBRID.avif",
    "sorento": "../Images/SORENTO.avif",
    "sorento-hybrid": "../Images/SORENTO HYBRID.avif",
    "sorento-plug-in": "../Images/SORENTO PHEV.avif",
    "telluride": "../Images/TELLURIDE.avif",
    "telluride-hybrid": "../Images/TELLURIDE HYBRID.avif",
    "carnival": "../Images/CARNIVAL .avif",
    "carnival-hybrid": "../Images/CARNIVAL HYBRID.avif",
    "ev9": "../Images/EV9.avif",
    "ev6": "../Images/EV6.avif"
  };
  const competitorImageByName = {
    "Chevy Equinox EV": "../Images/Equinox EV.avif",
    "Chrysler Pacifica": "../Images/Chrysler Pacifica.avif",
    "Chrysler Pacifica Hybrid": "../Images/Chrysler Pacifica Hybrid.avif",
    "Ford Escape PHEV": "../Images/Ford Escape PHEV.avif",
    "Ford Mustang Mach-E": "../Images/Ford Mustang Mach E.avif",
    "Honda Accord": "../Images/Honda Accord.avif",
    "Honda Civic": "../Images/Honda Civic.avif",
    "Honda CR-V": "../Images/Hodna Cr-V.avif",
    "Honda CR-V Hybrid": "../Images/Honda Cr-v Hybrid.avif",
    "Honda HR-V": "../Images/Honda HR-V.avif",
    "Honda Odyssey": "../Images/Honda Odyssey.avif",
    "Honda Pilot": "../Images/Honda Pilot.avif",
    "Hyundai Sonata": "../Images/Hyundai Sonata.webp",
    "Hyundai Palisade": "../Images/Hyundai Palisade.webp",
    "Hyundai Palisade Hybrid": "../Images/Hyundai Palisade Hybrid.webp",
    "Hyundai Santa Fe": "../Images/Hyundai Santa Fe.webp",
    "Hyundai Santa Fe Hybrid": "../Images/Hyundai Santa Fe Hybrid.webp",
    "Hyundai IONIQ 5": "../Images/Hyundai Ioniq 5.webp",
    "Hyundai Kona Hybrid": "../Images/Hyundai Kona.webp",
    "Hyundai Kona Electric": "../Images/Hyundai Kona Electric.webp",
    "Hyundai Tucson": "../Images/Hyundai Tuscon.webp",
    "Hyundai Tucson Hybrid": "../Images/Hyundai Tuscon.webp",
    "Nissan Kicks": "../Images/Nissan kicks.avif",
    "Nissan Sentra": "../Images/Nissan Sentra.avif",
    "Toyota Camry": "../Images/Toyota Camry.avif",
    "Toyota Corolla": "../Images/Toyota Corolla.avif",
    "Toyota Corolla Cross Hybrid": "../Images/Toyota Corolla Cross.avif",
    "Toyota Grand Highlander": "../Images/Toyota Grand Highlander.avif",
    "Toyota Grand Highlander Hybrid": "../Images/Toyota Grand Highlander hybrid.avif",
    "Toyota Prius Prime": "../Images/Toyota Prius Prime.avif",
    "Toyota RAV4": "../Images/Rav4.webp",
    "Toyota RAV4 Hybrid": "../Images/Rav4 hyrbid .avif",
    "Toyota RAV4 Prime": "../Images/RAV4 Prime.png_tcom_gallery_16x9",
    "Toyota Sienna": "../Images/Toyota Sienna.avif",
    "Toyota Sienna Hybrid": "../Images/Toyota Sienna Hybrid.avif",
    "Volvo EX30": "../Images/VOLVO EX30.avif",
    "Volvo EX90": "../Images/ex90.jpg",
    "Volvo XC90 Recharge": "../Images/XC90.avif",
    "Mazda CX-30": "../Images/Mazda CX-30 URL.png",
    "Mazda CX-90 PHEV": "../Images/Mazda CX-90 PHEV URL.png",
    "Mazda CX-5": "../Images/MAZDA CX-5.png",
    "Rivian R1S": "../Images/Rivian R1S.png",
    "Tesla Model X": "../Images/Tesla Model X.png",
    "Tesla Model Y": "../Images/Tesla Model Y.png",
    "Toyota Highlander": "../Images/Toyota Highlander.avif",
    "Toyota Highlander Hybrid": "../Images/Toyota Highlander Hybrid.avif"
  };
  const awardLogoByOrg = {
    "Cars.com": "../Images/Cars.com",
    "Car and Driver": "../Images/Car_and_Driver_logo.svg.png",
    "IIHS": "../Images/IIHS.png",
    "J.D. Power": "../Images/JD POWER.png",
    "MotorWeek": "../Images/MotorWeek.png",
    "Red Dot": "../Images/RED DOt.png",
    "U.S. News": "../Images/US NEWS AND WORLD.jpeg"
  };
  const grid = document.getElementById("modelGrid");
  if (grid) {
    grid.classList.add("category-layout");
    const search = document.getElementById("search");
    const emptyState = document.getElementById("emptyState");
    const sort = document.getElementById("sort");
    const params = new URLSearchParams(window.location.search);
    const summaries = {
      "Sedan": "Recognized for safety, value, and daily comfort.",
      "SUV": "Recognized for safety confidence and family practicality.",
      "Hybrid": "Recognized for fuel efficiency and all-around value.",
      "Plug-In Hybrid": "Recognized for electrified versatility and value.",
      "EV": "Recognized for EV innovation, range, and usability.",
      "MPV": "Recognized for family-focused practicality and comfort."
    };
    const typeOrder = {
      "Sedan": 1,
      "SUV": 2,
      "Hybrid": 3,
      "Plug-In Hybrid": 4,
      "MPV": 5,
      "EV": 6
    };
    function sortModels(list, mode) {
      if (mode === "lineup") return list.sort((a, b) => (typeOrder[a.type] || 99) - (typeOrder[b.type] || 99) || b.awardCount - a.awardCount || a.name.localeCompare(b.name));
      if (mode === "awards") return list.sort((a, b) => b.awardCount - a.awardCount || b.year.localeCompare(a.year));
      if (mode === "newest") return list.sort((a, b) => b.year.localeCompare(a.year) || b.awardCount - a.awardCount);
      if (mode === "name") return list.sort((a, b) => a.name.localeCompare(b.name));
      if (mode === "suv") return list.sort((a, b) => Number(b.type === "SUV") - Number(a.type === "SUV") || b.awardCount - a.awardCount);
      if (mode === "electrified") return list.sort((a, b) => Number(["Hybrid", "Plug-In Hybrid", "EV"].includes(b.type)) - Number(["Hybrid", "Plug-In Hybrid", "EV"].includes(a.type)) || b.awardCount - a.awardCount);
      if (mode === "sedan") return list.sort((a, b) => Number(b.type === "Sedan") - Number(a.type === "Sedan") || b.awardCount - a.awardCount);
      return list;
    }
    sort.value = params.get("sort") || "lineup";
    search.value = params.get("search") || "";
    function renderCard(m) {
      const src = (imageBySlug[m.slug] || "").replace("../", "");
      const sizeClass = m.slug === "sorento-plug-in" ? "car-img car-img-lg" : "car-img";
      const visual = src ? `<div class="image-stage"><img class="${sizeClass}" src="${src}" alt="${m.name}"></div>` : `<div class="ph">Image Placeholder</div>`;
      const summary = summaries[m.type] || "Recognized for quality, safety, and ownership value.";
      return `<article class="card rail-card"><a class="card-link" href="models/${m.slug}.html" aria-label="View ${m.name} accolades">${visual}<div class="content"><div class="tag">${m.type} • ${m.year}</div><h3>${m.name}</h3><p class="badge">🏆 ${m.awardCount} Awards & Accolades</p><p class="award-summary">${summary}</p><p class="rivals">Commonly compared with: ${m.competitors.slice(0,2).join(", ")}</p><div class="mini-stats"><span>Category: ${m.type}</span><span>Year: ${m.year}</span><span>Awards: ${m.awardCount}</span></div><span class="btn">View accolades</span></div></a></article>`;
    }
    function render() {
      const q = (search.value || "").toLowerCase();
      const s = sort.value;
      let list = models.filter((m) => (m.name.toLowerCase().includes(q) || m.competitors.join(" ").toLowerCase().includes(q) || m.type.toLowerCase().includes(q)));
      list = sortModels(list, s);
      emptyState.hidden = list.length > 0;
      const categories = ["Sedan", "SUV", "MPV", "Hybrid", "Plug-In Hybrid", "EV"];
      grid.innerHTML = categories.map((cat, i) => {
        const items = list.filter((m) => m.type === cat);
        if (!items.length) return "";
        return `<section class="category-section"><div class="section-head"><h3>${cat === "MPV" ? "Vans" : cat}</h3></div><div class="row-shell"><div class="row-scroll" id="row-${i}">${items.map(renderCard).join("")}</div><button class="row-next" type="button" data-target="row-${i}" aria-label="Scroll ${cat} right">›</button></div></section>`;
      }).join("");
      grid.querySelectorAll(".row-next").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = document.getElementById(btn.dataset.target);
          if (!target) return;
          target.scrollBy({ left: Math.max(260, target.clientWidth * 0.72), behavior: "smooth" });
        });
      });
    }
    [search, sort].forEach((el) => el.addEventListener("input", render));
    render();
  }

  const holder = document.getElementById("modelDetail");
  if (holder) {
    const slug = holder.dataset.model;
    const m = bySlug[slug];
    if (!m) { holder.innerHTML = "<p>Model not found.</p>"; return; }
    const src = imageBySlug[slug];
    const hero = src ? `<div class="image-stage detail-image-stage"><img class="car-img detail-car-img" src="${src}" alt="${m.name}"></div>` : `<div class="ph">${m.name} hero placeholder</div>`;
    const awardOrgs = [...new Set(m.awards.map((a) => {
      if (/Cars\\.com/i.test(a)) return "Cars.com";
      if (/Car and Driver|Editors' Choice|10Best/i.test(a)) return "Car and Driver";
      if (/IIHS|Top Safety Pick/i.test(a)) return "IIHS";
      if (/J\\.D\\. Power|IQS|ALG/i.test(a)) return "J.D. Power";
      if (/MotorWeek/i.test(a)) return "MotorWeek";
      if (/Red Dot/i.test(a)) return "Red Dot";
      if (/U\\.S\\. News/i.test(a)) return "U.S. News";
      return "Industry Recognition";
    }))];
    const researchedComparisons = compareData[slug] || {};
    const rivalMeta = {
      "Honda": { powertrain: "5 yr / 60k mi", basic: "3 yr / 36k mi" },
      "Toyota": { powertrain: "5 yr / 60k mi", basic: "3 yr / 36k mi" },
      "Nissan": { powertrain: "5 yr / 60k mi", basic: "3 yr / 36k mi" },
      "Mazda": { powertrain: "5 yr / 60k mi", basic: "3 yr / 36k mi" },
      "Ford": { powertrain: "5 yr / 60k mi", basic: "3 yr / 36k mi" },
      "Chevy": { powertrain: "5 yr / 60k mi", basic: "3 yr / 36k mi" },
      "Chrysler": { powertrain: "5 yr / 60k mi", basic: "3 yr / 36k mi" },
      "Hyundai": { powertrain: "10 yr / 100k mi", basic: "5 yr / 60k mi" },
      "Mitsubishi": { powertrain: "10 yr / 100k mi", basic: "5 yr / 60k mi" },
      "Volvo": { powertrain: "Varies by powertrain", basic: "4 yr / 50k mi" },
      "Tesla": { powertrain: "EV battery/drive coverage focus", basic: "4 yr / 50k mi" },
      "Rivian": { powertrain: "EV battery/drive coverage focus", basic: "5 yr / 60k mi" }
    };
    const getBrand = (name) => Object.keys(rivalMeta).find((b) => name.startsWith(b)) || "Other";
    const getCrossShopInsight = (list) => {
      const topPoints = list.slice(0, 3).map((point) => point.replace(/\.$/, "").toLowerCase());
      if (!topPoints.length) return "Cross-shopped for warranty coverage, safety tech, and value.";
      return `Cross-shopped for ${topPoints.join(", ")}.`;
    };
    const getOwnershipScore = (value) => {
      const years = Number((value.match(/(\d+(?:\.\d+)?)\s*yr/i) || [])[1] || 0);
      const months = Number((value.match(/(\d+(?:\.\d+)?)\s*mo/i) || [])[1] || 0);
      const milesRaw = (value.match(/(\d+(?:\.\d+)?)\s*k\s*mi/i) || [])[1];
      const fullMilesRaw = (value.match(/(\d[\d,]*)\s*mi/i) || [])[1];
      const miles = milesRaw ? Number(milesRaw) * 1000 : fullMilesRaw ? Number(fullMilesRaw.replace(/,/g, "")) : 0;
      const hasNumericCoverage = years > 0 || months > 0 || miles > 0;
      if (!hasNumericCoverage) return null;
      return {
        durationMonths: years * 12 + months,
        miles
      };
    };
    const compareOwnershipScore = (left, right) => {
      if (!left || !right) return 0;
      if (left.durationMonths !== right.durationMonths) return left.durationMonths - right.durationMonths;
      if (left.miles !== right.miles) return left.miles - right.miles;
      return 0;
    };
    const renderOwnershipRow = (title, kiaValue, rivalValue, rivalName) => {
      const kiaEntry = {
        brand: `Kia ${m.name}`,
        value: kiaValue,
        isKia: true
      };
      const rivalEntry = {
        brand: rivalName,
        value: rivalValue,
        isKia: false
      };
      const kiaScore = getOwnershipScore(kiaValue);
      const rivalScore = getOwnershipScore(rivalValue);
      let orderedEntries = [kiaEntry, rivalEntry];
      if (kiaScore && rivalScore) {
        const comparison = compareOwnershipScore(kiaScore, rivalScore);
        if (comparison > 0) {
          orderedEntries = [rivalEntry, kiaEntry];
        }
      }
      return `<div class="compare-row">
        ${orderedEntries.map((entry) => `<div class="compare-cell${entry.isKia ? " compare-cell-kia" : ""}">
          <span class="compare-label">${entry.brand}</span>
          <span class="compare-value">${entry.value}</span>
          <span class="compare-subvalue">${title}</span>
        </div>`).join("")}
      </div>`;
    };
    const renderSourceList = (sources) => {
      if (!sources || !sources.length) return "";
      return `<details class="compare-sources"><summary>Sources</summary><ul class="compare-source-list">${sources.map((source) => `<li><a class="source" href="${source.url}" target="_blank" rel="noopener">${source.label}</a></li>`).join("")}</ul></details>`;
    };
    const buildGenericComparisonProfile = (rivalName) => {
      const brand = getBrand(rivalName);
      const meta = rivalMeta[brand] || { powertrain: "Often 5 yr / 60k mi", basic: "Often 3 yr / 36k mi" };
      const betterPoints = (m.better || []).slice(0, 4);
      const leadAward = (m.awards || [])[0] || `${m.name} has sourced recognition highlighted in this guide.`;
      const comparisonRows = [
        {
          category: "Powertrain warranty",
          kia: "10 years / 100,000 miles.",
          rival: meta.powertrain
        },
        {
          category: "Basic warranty",
          kia: "5 years / 60,000 miles.",
          rival: meta.basic
        },
        {
          category: "Verified accolades",
          kia: `${m.awardCount} accolades highlighted on this guide.`,
          rival: `No rival-specific accolade count verified in current project sources.`
        },
        {
          category: "Lead recognition",
          kia: leadAward,
          rival: `No equivalent rival recognition is verified in current guide sources.`
        },
        {
          category: "Why shoppers compare",
          kia: betterPoints.length ? betterPoints.join(", ") : `${m.name} value and ownership confidence.`,
          rival: `${rivalName} is a frequent cross-shop alternative in this segment.`
        }
      ];
      const advantages = [
        ...(betterPoints.length ? betterPoints.map((point) => ({
          label: point,
          detail: `${m.name} is positioned here with ${point.toLowerCase()} versus commonly cross-shopped rivals.`
        })) : []),
        {
          label: "Longer warranty coverage",
          detail: `${m.name} carries Kia's 10-year/100,000-mile powertrain warranty and 5-year/60,000-mile basic warranty.`
        },
        {
          label: "Verified Kia recognition",
          detail: `${m.name} has ${m.awardCount} sourced accolade${m.awardCount === 1 ? "" : "s"} featured on this guide.`
        }
      ].slice(0, 5);
      const tradeoffs = [
        `${rivalName} warranty details in this guide do not exceed Kia's published coverage.`,
        `We have not added rival-specific award totals for ${rivalName} in current project sources.`,
        `Additional trim-level rival feature differences can be added as more sourced research is entered.`
      ];
      return {
        summary: `Cross-shopped for ${((m.better || []).slice(0, 3).join(", ") || "daily-driver value").toLowerCase()}.`,
        comparisonRows,
        advantages,
        tradeoffs,
        sources: (m.sources || []).map((url, index) => ({
          label: `${m.name} source ${index + 1}`,
          url
        }))
      };
    };
    const renderResearchRows = (rows, rivalName) => {
      if (!rows || !rows.length) return "";
      return rows.map((row) => `<div class="compare-row compare-row-direct">
        <div class="compare-cell compare-cell-kia">
          <span class="compare-label">Kia ${m.name}</span>
          <span class="compare-value">${row.kia}</span>
          <span class="compare-subvalue">${row.category}</span>
        </div>
        <div class="compare-cell">
          <span class="compare-label">${rivalName}</span>
          <span class="compare-value">${row.rival}</span>
          <span class="compare-subvalue">${row.category}</span>
        </div>
      </div>`).join("");
    };
    const renderResearchCard = (rivalName, profile) => {
      const image = competitorImageByName[rivalName] ? `<div class="comp-image-wrap"><img class="comp-image" src="${competitorImageByName[rivalName]}" alt="${rivalName}"></div>` : "";
      return `<article class="comp compare-card compare-card-research">
        <div class="compare-card-head">
          <strong>${rivalName}</strong>
          <span class="compare-head-subtitle">${profile.summary}</span>
        </div>
        ${image}
        <div class="compare-versus-head">
          <div class="compare-brand compare-brand-kia">
            <span class="compare-brand-name">Kia ${m.name}</span>
            <span class="compare-pill">Why Kia</span>
          </div>
          <div class="compare-brand compare-brand-rival">
            <span class="compare-brand-name">${rivalName}</span>
          </div>
        </div>
        ${renderResearchRows(profile.comparisonRows, rivalName)}
        <div class="compare-row compare-row-research">
          <div class="compare-cell compare-cell-kia compare-cell-block">
            <p class="compare-block-title">Key Kia advantages</p>
            <div class="compare-advantage-list">${(profile.advantages || []).map((item) => `<div class="compare-advantage-row">
              <span class="compare-advantage-icon" aria-hidden="true">✓</span>
              <div>
                <span class="compare-advantage-label">${item.label}</span>
                <span class="compare-advantage-detail">${item.detail}</span>
              </div>
            </div>`).join("")}</div>
          </div>
          <div class="compare-cell compare-cell-block compare-cell-rival-block">
            <p class="compare-block-title compare-block-title-muted">Competitor tradeoffs</p>
            ${(profile.tradeoffs && profile.tradeoffs.length) ? `<ul class="compare-tradeoff-list">${profile.tradeoffs.map((item) => `<li>${item}</li>`).join("")}</ul>` : `<p class="compare-tradeoff-empty">No verified tradeoff callouts surfaced in current sources.</p>`}
          </div>
        </div>
        ${renderSourceList(profile.sources)}
      </article>`;
    };
    const compareCards = m.competitors.map((c) => {
      const profile = researchedComparisons[c] || buildGenericComparisonProfile(c);
      return renderResearchCard(c, profile);
    }).join("");
    const logos = awardOrgs.map((org) => {
      const src = awardLogoByOrg[org];
      if (!src) return `<span class="logo-pill">${org}</span>`;
      return `<span class="logo-pill"><img src="${src}" alt="${org} logo"><span>${org}</span></span>`;
    }).join("");
    holder.innerHTML = `<section class="panel panel-plain detail-shell">${hero}<div class="detail-head"><div class="tag">${m.type} • ${m.year}</div><h2>${m.name} accolades</h2><p class="award-summary">Recognized by major automotive and consumer publications for quality, safety, value, and ownership confidence.</p><div class="mini-stats"><span>Category: ${m.type}</span><span>Year: ${m.year}</span><span>Awards: ${m.awardCount}</span><span>Rivals: ${m.competitors.length}</span></div><div class="award-logos">${logos}</div></div><div class="detail-section"><h3>Kia vs commonly compared rivals</h3><p class="compare-swipe-hint" id="compareSwipeHint">Swipe to compare more rivals →</p><div class="compare-strip" id="compareStrip">${compareCards}</div><div class="compare-progress" id="compareProgress" aria-label="Rival comparison progress"></div><p class="rivals">Warranty terms shown for quick shopping comparison and may vary by trim/model year. Confirm final details before purchase.</p></div><div class="detail-section"><h3>Verified awards and recognition</h3><ul class="list">${m.awards.map((x)=>`<li>${x}</li>`).join("")}</ul></div><div class="detail-section"><h3>Sources</h3><ul class="list">${m.sources.map((u)=>`<li><a class="source" href="${u}" target="_blank" rel="noopener">${u}</a></li>`).join("")}</ul></div></section>`;

    const compareStrip = document.getElementById("compareStrip");
    const compareProgress = document.getElementById("compareProgress");
    const compareCardsNodes = compareStrip ? [...compareStrip.querySelectorAll(".compare-card")] : [];
    if (compareStrip && compareProgress && compareCardsNodes.length) {
      compareProgress.innerHTML = compareCardsNodes.map((_, index) => `<button class="compare-dot${index === 0 ? " active" : ""}" type="button" aria-label="View rival ${index + 1}" aria-pressed="${index === 0 ? "true" : "false"}"></button>`).join("");
      const dots = [...compareProgress.querySelectorAll(".compare-dot")];
      const updateActiveCard = () => {
        const stripLeft = compareStrip.getBoundingClientRect().left;
        let activeIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;
        compareCardsNodes.forEach((card, index) => {
          const cardDistance = Math.abs(card.getBoundingClientRect().left - stripLeft);
          if (cardDistance < closestDistance) {
            closestDistance = cardDistance;
            activeIndex = index;
          }
        });
        dots.forEach((dot, index) => {
          const isActive = index === activeIndex;
          dot.classList.toggle("active", isActive);
          dot.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
      };
      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          compareCardsNodes[index].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
        });
      });
      compareStrip.addEventListener("scroll", updateActiveCard, { passive: true });
      window.addEventListener("resize", updateActiveCard);
      updateActiveCard();
      const hintKey = `kia-compare-hint-${slug}`;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReducedMotion && compareCardsNodes.length > 1 && !window.sessionStorage.getItem(hintKey)) {
        compareStrip.classList.add("compare-strip-nudge");
        window.setTimeout(() => {
          compareStrip.scrollBy({ left: 8, behavior: "smooth" });
          window.setTimeout(() => {
            compareStrip.scrollBy({ left: -8, behavior: "smooth" });
            compareStrip.classList.remove("compare-strip-nudge");
          }, 260);
        }, 260);
        window.sessionStorage.setItem(hintKey, "seen");
      }
    }
  }

  const awardPage = document.getElementById("awardCompany");
  if (awardPage) {
    const key = awardPage.dataset.company || "";
    const companyMatchers = {
      "cars-com": { label: "Cars.com", re: /Cars\.com/i },
      "car-and-driver": { label: "Car and Driver", re: /Car and Driver|Editors' Choice|10Best/i },
      "iihs": { label: "IIHS", re: /IIHS|Top Safety Pick/i },
      "nhtsa": { label: "NHTSA", re: /NHTSA/i },
      "jd-power": { label: "J.D. Power", re: /J\.D\. Power|IQS|ALG/i },
      "motorweek": { label: "MotorWeek", re: /MotorWeek/i },
      "red-dot": { label: "Red Dot", re: /Red Dot/i },
      "us-news": { label: "U.S. News", re: /U\.S\. News/i }
    };
    const company = companyMatchers[key];
    if (!company) {
      awardPage.innerHTML = "<p>Company not found.</p>";
      return;
    }
    const rows = models.map((m) => {
      const hits = m.awards.filter((a) => company.re.test(a));
      if (!hits.length) return "";
      return `<article class="card"><div class="content"><div class="tag">${m.type} • ${m.year}</div><h3>${m.name}</h3><p class="badge">🏆 ${hits.length} ${company.label} accolade${hits.length > 1 ? "s" : ""}</p><ul class="list">${hits.map((h) => `<li>${h}</li>`).join("")}</ul><a class="btn" href="../models/${m.slug}.html">View ${m.name}</a></div></article>`;
    }).filter(Boolean).join("");
    awardPage.innerHTML = `<section class="panel panel-plain"><div class="panel-intro"><h2>${company.label} Awards by Kia Model</h2><p>Browse every current model in this site that has ${company.label} recognition.</p></div><div class="grid">${rows || '<div class="empty-state">No awards found for this company in current data.</div>'}</div></section>`;
  }
})();
