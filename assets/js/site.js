(() => {
  const page = document.body.dataset.page || "home";
  const navItems = [
    ["home", "Home", "index.html"],
    ["about", "About", "about.html"],
    ["companies", "For Companies", "companies.html"],
    ["holdings", "Navon Holdings", "holdings.html"],
    ["foundation", "Foundation", "foundation.html"],
    ["insights", "Insights", "insights.html"],
    ["faq", "FAQ", "faq.html"],
    ["contact", "Contact", "contact.html"],
  ];

  const navLink = ([key, label, href]) =>
    `<a class="nav-link ${page === key ? "active" : ""}" href="${href}">${label}</a>`;
  const header = `

    <header class="site-header">
      <div class="max-w-7xl mx-auto px-5 lg:px-6 h-[82px] flex items-center justify-between gap-5">
        <a href="index.html" class="flex items-center gap-3 shrink-0" aria-label="Navon Jobs Ukraine home">
         <a href="index.html" class="flex items-center shrink-0" aria-label="Navon Jobs Ukraine home">
    <img src="logo.png" alt="Navon Jobs Ukraine" class="h-12 w-auto object-contain">
</a>
        </a>
        <nav class="hidden xl:flex items-center gap-6">${navItems.map(navLink).join("")}</nav>
        <div class="flex items-center gap-3">
          <div class="gtranslate_wrapper" aria-label="Translate website"></div>
          <a class="btn-secondary !py-3 !px-4 hidden lg:inline-flex" href="contact.html">Discuss your needs <span aria-hidden="true">↗</span></a>
        </div>
        <button id="menu-toggle" class="xl:hidden w-11 h-11 border border-[#dfe7e1] rounded flex flex-col items-center justify-center gap-[5px]" aria-label="Open menu" aria-expanded="false"><span class="w-5 h-[2px] bg-[#102b32]"></span><span class="w-5 h-[2px] bg-[#102b32]"></span><span class="w-5 h-[2px] bg-[#102b32]"></span></button>
      </div>
      <div id="mobile-menu" class="mobile-nav xl:hidden hidden border-t border-[#e2e9e4] bg-white px-5 py-5 flex-col gap-4">${navItems.map(navLink).join("")}<a class="btn-secondary w-full" href="contact.html">Discuss your needs ↗</a></div>
    </header>`;

  const footer = `
    <footer class="site-footer">
      <div class="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div class="lg:col-span-1">
          <a href="index.html" class="flex items-center gap-3 mb-5"><span class="brand-mark">N</span><span><span class="brand-name block !text-white">NAVON</span><span class="brand-sub block mt-1 !text-white/50">JOBS UKRAINE</span></span></a>
          <p class="text-white/65 text-sm leading-7 max-w-xs">Connecting Ukrainian businesses with global talent through international recruitment and workforce solutions.</p>
          <a href="mailto:contact@navonjobs.com" class="inline-block mt-5 text-[#fff] text-sm">contact@navonjobs.com</a>
        </div>
        <div><div class="footer-title">Explore</div><div class="flex flex-col gap-3">${navItems
          .slice(0, 4)
          .map(([k, l, h]) => `<a class="footer-link" href="${h}">${l}</a>`)
          .join("")}</div></div>
        <div><div class="footer-title">More</div><div class="flex flex-col gap-3"><a class="footer-link" href="foundation.html">Emilia Foundation</a><a class="footer-link" href="insights.html">Blog & Insights</a><a class="footer-link" href="faq.html">Frequently asked questions</a><a class="footer-link" href="contact.html">Contact our team</a></div></div>
        <div><div class="footer-title">International network</div><p class="text-white/65 text-sm leading-7">Romania · Moldova · Bulgaria · Türkiye<br>Nepal · Bangladesh · Sri Lanka<br>Saudi Arabia · United Arab Emirates</p><a href="about.html#branches" class="inline-block mt-4 text-[#fff] text-sm font-bold">View branch contacts ↗</a></div>
      </div>
      <div class="border-t border-white/10"><div class="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-[11px] text-white/45"><span>© <span id="current-year"></span> Navon Jobs Ukraine. All rights reserved.</span><span>International Recruitment & Asian Workforce Solutions</span></div></div>
    </footer>`;

  const headerTarget = document.querySelector("[data-site-header]");
  const footerTarget = document.querySelector("[data-site-footer]");
  if (headerTarget) headerTarget.innerHTML = header;
  if (footerTarget) footerTarget.innerHTML = footer;
  // Load GTranslate only after its selector container has been added to the DOM.
  if (!document.querySelector("script[data-gtranslate-loader]")) {
    const gtScript = document.createElement("script");
    gtScript.src = "https://cdn.gtranslate.net/widgets/latest/dropdown.js";
    gtScript.defer = true;
    gtScript.dataset.gtranslateLoader = "true";
    document.body.appendChild(gtScript);
  }
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  menuToggle?.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  mobileMenu?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }),
  );

  document
    .querySelectorAll("[data-year]")
    .forEach((el) => (el.textContent = new Date().getFullYear()));

  // Client-side form helper: opens the visitor's email application; no backend is included.
  document.querySelectorAll("[data-mail-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const recipient =
        (window.NAVON_CONFIG && window.NAVON_CONFIG.generalEmail) ||
        "contact@navonjobs.com";
      const subject = encodeURIComponent(
        `Website enquiry — ${data.get("subject") || data.get("company") || "Navon Jobs Ukraine"}`,
      );
      const body = encodeURIComponent(
        [
          `Name: ${data.get("name") || ""}`,
          `Company: ${data.get("company") || ""}`,
          `Email: ${data.get("email") || ""}`,
          `Telephone: ${data.get("phone") || ""}`,
          `Positions / workforce needs: ${data.get("requirements") || ""}`,
          `Message: ${data.get("message") || ""}`,
        ].join("\n"),
      );
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      const status = form.querySelector("[data-form-status]");
      if (status)
        status.textContent =
          "Your email application should open with the enquiry details. If it does not, write to contact@navonjobs.com.";
    });
  });

  // Category filters on the insights page.
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) => {
        b.classList.remove("bg-[#102b32]", "text-white");
        b.classList.add("bg-white", "text-[#40585b]");
      });
      button.classList.add("bg-[#102b32]", "text-white");
      button.classList.remove("bg-white", "text-[#40585b]");
      document.querySelectorAll("[data-category]").forEach((card) => {
        card.classList.toggle(
          "hidden",
          filter !== "all" && card.dataset.category !== filter,
        );
      });
    });
  });
})();
