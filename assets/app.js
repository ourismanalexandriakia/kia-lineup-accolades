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
    const menu = document.createElement("nav");
    menu.className = "nav-menu";
    menu.innerHTML = `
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
    `;
    nav.appendChild(menu);
    const navToggle = document.createElement("button");
    navToggle.className = "nav-toggle";
    navToggle.type = "button";
    navToggle.setAttribute("aria-label", "Toggle navigation");
    navToggle.textContent = "☰";
    nav.appendChild(navToggle);

    navToggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      navToggle.textContent = isOpen ? "✕" : "☰";
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.classList.toggle("nav-open", isOpen);
    });
    menu.querySelectorAll(".submenu-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.parentElement;
        group.classList.toggle("open");
      });
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        navToggle.textContent = "☰";
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }
  buildNav();

  const models = window.KIA_MODELS || [];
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
    sort.value = "lineup";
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
    const compareCards = m.competitors.map((c) => {
      const brand = getBrand(c);
      const meta = rivalMeta[brand] || { powertrain: "Often 5 yr / 60k mi", basic: "Often 3 yr / 36k mi" };
      const image = competitorImageByName[c] ? `<div class="comp-image-wrap"><img class="comp-image" src="${competitorImageByName[c]}" alt="${c}"></div>` : "";
      return `<article class="comp compare-card"><strong>${c}</strong>
        ${image}
        <div class="compare-row"><span>Kia ${m.name}</span><span>10 yr / 100k mi powertrain</span></div>
        <div class="compare-row"><span>${c}</span><span>${meta.powertrain}</span></div>
        <div class="compare-row"><span>Kia basic warranty</span><span>5 yr / 60k mi</span></div>
        <div class="compare-row"><span>${c} basic warranty</span><span>${meta.basic}</span></div>
        <div class="compare-row"><span>Kia recognition</span><span>${m.awardCount} model accolades listed</span></div>
        <div class="compare-row"><span>Why shoppers cross-shop</span><span>${m.better.join(" • ")}</span></div>
      </article>`;
    }).join("");
    const logos = awardOrgs.map((org) => {
      const src = awardLogoByOrg[org];
      if (!src) return `<span class="logo-pill">${org}</span>`;
      return `<span class="logo-pill"><img src="${src}" alt="${org} logo"><span>${org}</span></span>`;
    }).join("");
    holder.innerHTML = `<section class="panel panel-plain detail-shell">${hero}<div class="detail-head"><div class="tag">${m.type} • ${m.year}</div><h2>${m.name} accolades</h2><p class="award-summary">Recognized by major automotive and consumer publications for quality, safety, value, and ownership confidence.</p><div class="mini-stats"><span>Category: ${m.type}</span><span>Year: ${m.year}</span><span>Awards: ${m.awardCount}</span><span>Rivals: ${m.competitors.length}</span></div><div class="award-logos">${logos}</div></div><div class="detail-section"><h3>Verified awards and recognition</h3><ul class="list">${m.awards.map((x)=>`<li>${x}</li>`).join("")}</ul></div><div class="detail-section"><h3>Kia vs commonly compared rivals</h3><div class="compare-strip">${compareCards}</div><p class="rivals">Warranty terms shown for quick shopping comparison and may vary by trim/model year. Confirm final details before purchase.</p></div><div class="detail-section"><h3>Sources</h3><ul class="list">${m.sources.map((u)=>`<li><a class="source" href="${u}" target="_blank" rel="noopener">${u}</a></li>`).join("")}</ul></div></section>`;
  }

  const awardPage = document.getElementById("awardCompany");
  if (awardPage) {
    const key = awardPage.dataset.company || "";
    const companyMatchers = {
      "cars-com": { label: "Cars.com", re: /Cars\.com/i },
      "car-and-driver": { label: "Car and Driver", re: /Car and Driver|Editors' Choice|10Best/i },
      "iihs": { label: "IIHS", re: /IIHS|Top Safety Pick/i },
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
