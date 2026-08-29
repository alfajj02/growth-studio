(() => {
  "use strict";

  // Add the direct WhatsApp number with country code, without + or spaces.
  // Example: const WHATSAPP_NUMBER = "919876543210";
  const WHATSAPP_NUMBER = "";

  const services = [
    {
      slug: "landing-pages-websites",
      number: "01",
      shortTitle: "Landing pages",
      title: "Landing Page Design & Development",
      eyebrow: "One offer · One journey · One action",
      summary: "Focused, mobile-first landing pages built to turn campaign traffic and customer interest into clear enquiries, bookings or sales actions.",
      outcome: "More focused enquiries",
      overview: "A landing page has one job: help the right visitor understand the offer and take the next step. We combine offer positioning, conversion copy, responsive design, trust signals and a focused action path so every section supports the same business goal.",
      deliverables: [
        ["Offer & audience strategy", "A focused conversion plan built around who the page is for, what it promises and what action matters."],
        ["Conversion copy structure", "Clear headlines, proof, objections, offer details and calls to action arranged for fast decisions."],
        ["Premium responsive design", "A distinctive, mobile-first interface designed carefully for phones, tablets and desktops."],
        ["Lead or booking action", "WhatsApp, call, enquiry, booking or payment-ready pathways placed at the right decision points."],
        ["Campaign alignment", "Message consistency between the advertisement, search intent and the landing-page experience."],
        ["Launch & measurement setup", "Performance, accessibility, metadata and analytics-ready conversion events for a clean launch."],
      ],
      process: [
        ["Discover", "Understand the business, audience, offer and primary conversion goal."],
        ["Structure", "Plan the message, sections and decision path before visual design begins."],
        ["Design & build", "Create the responsive experience and connect every interaction."],
        ["Review & launch", "Refine the final details, verify the journey and take the site live."],
      ],
      bestFor: ["Paid advertising campaigns", "New service launches", "Appointment generation", "WhatsApp lead capture", "Limited-time offers", "Single-product promotion"],
      measures: ["Enquiry actions", "Conversion rate", "Message consistency", "Mobile experience"],
      note: "The page scope, integrations and measurement plan are confirmed after discovery so the build stays focused on the real campaign goal.",
    },
    {
      slug: "business-websites",
      number: "02",
      shortTitle: "Business websites",
      title: "Business Website Development",
      eyebrow: "Strategy · Design · Full website build",
      summary: "Complete multi-page business websites that explain your services, build trust and give customers a clear route to contact, enquire or book.",
      outcome: "A credible digital home",
      overview: "A full business website must do more than look professional. It should organise every important service, answer customer questions, support search visibility and connect all enquiry routes. We plan the structure, write the customer journey and build the complete responsive experience as one business asset.",
      deliverables: [
        ["Website strategy", "Audience, goals, page requirements and conversion priorities translated into a practical build plan."],
        ["Information architecture", "A clear sitemap and navigation structure for services, company information, proof and contact paths."],
        ["Full responsive UI", "Premium page designs that stay consistent, readable and easy to use across every screen size."],
        ["Core business pages", "Home, About, Services, individual service details, Contact and other agreed pages fully developed."],
        ["SEO & performance basics", "Search-friendly metadata, semantic structure, mobile performance and accessibility foundations."],
        ["Launch-ready connections", "Forms, WhatsApp, maps, analytics and agreed business tools connected before handoff."],
      ],
      process: [
        ["Plan", "Define website goals, page scope, audience questions and required business integrations."],
        ["Structure", "Build the sitemap, page hierarchy and content journey before visual development."],
        ["Design & develop", "Create and connect the complete responsive website with consistent interactions."],
        ["Verify & launch", "Review content, links, forms, responsive behavior and technical readiness before launch."],
      ],
      bestFor: ["Established local businesses", "Clinics and professionals", "Restaurants and hospitality", "Service companies", "Education and coaching", "Growing brands with multiple services"],
      measures: ["Service-page engagement", "Enquiry actions", "Search readiness", "Mobile usability"],
      note: "The exact page count, content support, integrations and maintenance plan are defined in the project scope before development begins.",
    },
    {
      slug: "local-seo",
      number: "03",
      shortTitle: "Local SEO",
      title: "Local SEO",
      eyebrow: "Service pages · Local intent · Search foundations",
      summary: "Search-ready website and local-presence foundations that help nearby customers discover the right service and location pages.",
      outcome: "Improve local discovery",
      overview: "Local SEO connects the services you offer, the places you serve and the questions customers search for. We strengthen website structure, on-page signals and business information without promising artificial shortcuts or guaranteed rankings.",
      deliverables: [
        ["Local search audit", "Review website structure, priority services, service areas, current visibility and the most useful gaps to address."],
        ["Service & location structure", "A practical page plan that matches real customer needs without thin or duplicated location content."],
        ["On-page optimisation", "Clear titles, headings, copy, internal links and structured information aligned with relevant local intent."],
        ["Technical foundations", "Indexing, mobile usability, page performance and crawl signals checked across priority pages."],
        ["Business information consistency", "Core name, address, phone and service information organised consistently across agreed listings."],
        ["Measurement plan", "Search visibility, qualified website actions and enquiry routes reviewed through practical reporting."],
      ],
      process: [
        ["Audit", "Understand the current website, service areas, search demand and technical gaps."],
        ["Prioritise", "Choose the pages and local searches with the clearest connection to business value."],
        ["Implement", "Improve structure, content, internal links and technical search foundations."],
        ["Improve", "Review useful search and enquiry signals, then strengthen the next priority."],
      ],
      bestFor: ["Service-area businesses", "Clinics and professionals", "Home-service businesses", "Education and coaching", "Hospitality businesses", "Brands targeting nearby customers"],
      measures: ["Priority search visibility", "Organic landing-page visits", "Qualified website actions", "Local enquiry quality"],
      note: "Search visibility grows through consistent, relevant work. No responsible SEO service can guarantee a specific ranking or instant result.",
    },
    {
      slug: "google-business-profile",
      number: "04",
      shortTitle: "Google My Business",
      title: "Google My Business Management",
      eyebrow: "Google Business Profile · Maps · Reviews",
      summary: "Google Business Profile setup and ongoing optimisation that keep your Maps presence accurate, useful and ready for customer action.",
      outcome: "Strengthen your Maps presence",
      overview: "Google My Business is now called Google Business Profile, but customers still use both names. We manage the profile as a living business channel—keeping information accurate, services clear, trust signals active and customer actions easy to complete.",
      deliverables: [
        ["Profile setup or audit", "Review access, verification status, duplicate risks, policy issues, completeness and current performance gaps."],
        ["Categories & business details", "Primary category, supporting categories, hours, service areas, attributes and contact paths organised accurately."],
        ["Services & profile copy", "Customer-friendly business descriptions, services, products and action links structured around real intent."],
        ["Photos & update plan", "A practical publishing rhythm for genuine business photos, updates, offers and useful announcements."],
        ["Review response workflow", "A policy-safe system for requesting reviews, responding consistently and learning from recurring feedback."],
        ["Profile performance review", "Calls, website clicks, direction requests and visibility patterns translated into clear next actions."],
      ],
      process: [
        ["Verify", "Confirm access, ownership, business eligibility and any profile issues that need resolution."],
        ["Optimise", "Complete and organise the profile around accurate information and customer decisions."],
        ["Activate", "Introduce the agreed photo, update and review-response workflows."],
        ["Manage", "Review performance, maintain accuracy and improve the profile through real customer signals."],
      ],
      bestFor: ["Clinics and dentists", "Restaurants and cafés", "Salons and gyms", "Home-service businesses", "Retail stores", "Businesses serving a local area"],
      measures: ["Profile discovery", "Calls and directions", "Website actions", "Review activity"],
      note: "Profile verification and reinstatement decisions are controlled by Google. We follow platform policies and never promise a guaranteed ranking or approval outcome.",
    },
    {
      slug: "whatsapp-automation",
      number: "05",
      shortTitle: "WhatsApp",
      title: "WhatsApp Business Automation",
      eyebrow: "Respond · Qualify · Follow up",
      summary: "Structured WhatsApp journeys that reduce missed enquiries and help the right conversations move forward faster.",
      outcome: "Faster response",
      overview: "Automation should make communication more helpful, not less human. We map the real enquiry journey, automate repetitive steps and preserve a clear handoff whenever a person needs to join the conversation.",
      deliverables: [
        ["Conversation map", "A complete view of enquiry sources, questions, qualification steps and human handoffs."],
        ["Welcome & response flows", "Useful first replies that set expectations and guide customers to the right next step."],
        ["Lead qualification", "Short, relevant questions that organise intent without making the experience feel like a form."],
        ["Routing & notifications", "Clear paths for sales, support, bookings or priority enquiries."],
        ["Follow-up sequences", "Thoughtful reminders for conversations that need a timely next action."],
        ["Human handover rules", "Defined points where automation stops and the business takes over with full context."],
      ],
      process: [
        ["Map", "Understand how enquiries arrive, what customers ask and where replies are missed."],
        ["Design", "Write the conversation logic, response tone and qualification path."],
        ["Connect", "Set up the approved WhatsApp tools and connect the required business journey."],
        ["Improve", "Review conversation outcomes and refine unclear or low-performing steps."],
      ],
      bestFor: ["High-enquiry local businesses", "Appointment-led services", "Campaign lead follow-up", "Customer support triage", "Booking qualification", "Small sales teams"],
      measures: ["Response time", "Qualified enquiries", "Follow-up completion", "Human handover rate"],
      note: "The exact setup depends on message volume, required integrations and whether WhatsApp Business App or the official WhatsApp Business Platform is the right fit.",
    },
    {
      slug: "facebook-ads",
      number: "06",
      shortTitle: "Meta Ads",
      title: "Facebook & Instagram Ads",
      eyebrow: "Offer · Creative · Testing",
      summary: "Focused Meta campaigns that connect the right offer, creative angle and landing journey into one measurable system.",
      outcome: "Qualified attention",
      overview: "Paid social works best when the campaign is not isolated from the business offer. We shape the message, creative testing plan, audience structure and conversion destination together, then learn from actual customer response.",
      deliverables: [
        ["Offer & funnel review", "A clear view of what the campaign is selling and what happens after the click or message."],
        ["Campaign structure", "Objective, audience, placement and budget logic organised for useful testing."],
        ["Creative direction", "Practical hooks, angles and formats designed around customer attention and intent."],
        ["Conversion destination", "Alignment between the advertisement, landing page, lead form or WhatsApp journey."],
        ["Tracking plan", "The essential events and lead signals needed to judge performance responsibly."],
        ["Optimisation rhythm", "A disciplined review process for creative, audience and conversion-quality decisions."],
      ],
      process: [
        ["Align", "Define the offer, audience, target action and realistic campaign objective."],
        ["Create", "Develop the campaign structure and the first set of testable creative angles."],
        ["Launch", "Connect tracking, verify the complete path and start with controlled tests."],
        ["Learn", "Use lead quality and conversion signals to guide the next optimisation."],
      ],
      bestFor: ["Local lead generation", "New offer launches", "Appointment campaigns", "Awareness with a clear action", "Retargeting journeys", "WhatsApp lead campaigns"],
      measures: ["Qualified lead cost", "Lead quality", "Click-through rate", "Conversion actions"],
      note: "Advertising spend is separate from service fees. Results depend on the offer, market, budget, creative and sales follow-up; specific outcomes are never guaranteed.",
    },
    {
      slug: "google-ads",
      number: "07",
      shortTitle: "Google Ads",
      title: "Google Ads",
      eyebrow: "Intent · Relevance · Conversion",
      summary: "Search campaigns designed to connect active customer demand with the most relevant offer and next step.",
      outcome: "Capture demand",
      overview: "Google Ads can reach people at the moment they are looking for a solution. The work is to choose valuable intent, avoid waste and keep the keyword, advertisement and landing experience closely aligned.",
      deliverables: [
        ["Demand & intent research", "Priority searches grouped by customer need, location and commercial value."],
        ["Campaign architecture", "Focused campaigns and ad groups that keep budget, intent and reporting clear."],
        ["Ad messaging", "Relevant, specific copy that reflects the search and sets accurate expectations."],
        ["Negative keyword plan", "Ongoing exclusions that reduce irrelevant clicks and protect useful spend."],
        ["Landing-page alignment", "A consistent path from search to advertisement to the final conversion action."],
        ["Tracking & optimisation", "Conversion measurement and a practical rhythm for search-term, bid and budget decisions."],
      ],
      process: [
        ["Research", "Map valuable searches, locations, competitors and likely sources of wasted spend."],
        ["Build", "Create the campaign, message, targeting and conversion-measurement structure."],
        ["Launch", "Verify ads, destinations and tracking before controlled activation."],
        ["Optimise", "Improve relevance and lead quality using real search terms and conversion data."],
      ],
      bestFor: ["Urgent local services", "High-intent appointments", "Location-based demand", "Specific service campaigns", "Established offers", "Search-led lead generation"],
      measures: ["Conversion actions", "Qualified lead cost", "Search relevance", "Wasted spend reduction"],
      note: "Advertising spend is separate from service fees. Campaign performance depends on demand, competition, budget, offer quality and customer follow-up.",
    },
  ];

  const bySlug = Object.fromEntries(services.map((service) => [service.slug, service]));

  function path(root, target) {
    return `${root}${target}`;
  }

  function header(root, current = "") {
    const nav = [
      ["Projects", `${path(root, "index.html")}#work`, "projects"],
      ["Services", `${path(root, "index.html")}#services`, "services"],
      ["About", `${path(root, "index.html")}#about`, "about"],
      ["Contact", path(root, "contact/index.html"), "contact"],
    ];

    return `
      <header class="site-header">
        <a class="brand" href="${path(root, "index.html")}" aria-label="Growth Studio home">
          <span class="brand-mark" aria-hidden="true"><img src="${path(root, "assets/logo.png")}" alt="" width="1536" height="1206"></span>
          <span class="brand-copy">GROWTH<br><em>STUDIO</em></span>
        </a>
        <nav aria-label="Main navigation" id="main-nav">
          ${nav.map(([label, href, key]) => `<a href="${href}"${current === key ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
          <a class="mobile-project-link" href="${path(root, "start-a-project/index.html")}"${current === "project" ? ' aria-current="page"' : ""}>Start a project <span>↗</span></a>
        </nav>
        <a class="header-cta" href="${path(root, "start-a-project/index.html")}"${current === "project" ? ' aria-current="page"' : ""}>Start a project <span>↗</span></a>
        <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav">MENU</button>
      </header>`;
  }

  function footer(root) {
    return `
      <footer>
        <a class="brand footer-brand" href="${path(root, "index.html")}" aria-label="Growth Studio home">
          <span class="brand-mark" aria-hidden="true"><img src="${path(root, "assets/logo.png")}" alt="" width="1536" height="1206"></span>
          <span class="brand-copy">GROWTH<br><em>STUDIO</em></span>
        </a>
        <p>Websites · Google visibility · WhatsApp automation · Murshidabad, India</p>
        <div class="footer-links"><a href="${path(root, "contact/index.html")}">Contact</a><a href="${path(root, "start-a-project/index.html")}">Start a project ↗</a></div>
      </footer>`;
  }

  function renderServicePage() {
    const app = document.querySelector("#app");
    const slug = document.body.dataset.service;
    const root = document.body.dataset.root || "../../";
    const service = bySlug[slug];
    if (!app || !service) return;

    const others = services.filter((item) => item.slug !== service.slug);
    app.innerHTML = `
      <div class="scroll-rail" aria-hidden="true"><span></span></div>
      ${header(root, "services")}
      <section class="service-detail-hero">
        <div class="service-hero-grid" aria-hidden="true"></div>
        <div class="service-hero-top reveal"><a href="${path(root, "index.html")}#services">← All services</a><span>${service.number} / 07</span></div>
        <div class="service-hero-copy reveal"><span class="page-eyebrow"><i></i>${service.eyebrow}</span><h1>${service.title}</h1><p>${service.summary}</p></div>
        <div class="service-outcome-panel reveal"><span>PRIMARY OUTCOME</span><strong>${service.outcome}</strong><b aria-hidden="true">◎</b></div>
      </section>
      <section class="service-overview-section">
        <div class="service-overview-index reveal"><span>01 / THE SERVICE</span><b aria-hidden="true">◇</b></div>
        <div class="service-overview-copy reveal"><h2>Built around the<br><em>customer decision.</em></h2><p>${service.overview}</p></div>
      </section>
      <section class="service-deliverables-section">
        <div class="service-section-heading reveal"><span class="section-number">02 / WHAT YOU GET</span><h2>A complete,<br><em>business-ready system.</em></h2></div>
        <div class="deliverables-grid">${service.deliverables.map(([title, description], index) => `<article class="deliverable-card reveal"><span>${String(index + 1).padStart(2, "0")}</span><b aria-hidden="true">□</b><h3>${title}</h3><p>${description}</p></article>`).join("")}</div>
      </section>
      <section class="service-process-section">
        <div class="service-section-heading service-section-heading-dark reveal"><span class="section-number">03 / HOW IT WORKS</span><h2>Four focused<br><em>working stages.</em></h2></div>
        <div class="service-process-list">${service.process.map(([title, description], index) => `<article class="service-process-row reveal"><span>${String(index + 1).padStart(2, "0")}</span><h3>${title}</h3><p>${description}</p><b aria-hidden="true">→</b></article>`).join("")}</div>
      </section>
      <section class="service-fit-section">
        <div class="fit-column reveal"><span class="section-number">04 / A STRONG FIT FOR</span><h2>Made for<br><em>practical growth.</em></h2><div class="fit-list">${service.bestFor.map(item => `<div><span aria-hidden="true">✓</span>${item}</div>`).join("")}</div></div>
        <div class="measure-column reveal"><div class="measure-icon">▥</div><span>USEFUL SIGNALS</span><h3>What we pay attention to</h3><div class="measure-list">${service.measures.map((item, index) => `<div><span>0${index + 1}</span><strong>${item}</strong></div>`).join("")}</div><p>${service.note}</p></div>
      </section>
      <section class="service-next-section">
        <div class="service-next-copy reveal"><span class="section-number">05 / NEXT STEP</span><h2>Make ${service.shortTitle} part of<br>one <em>growth system.</em></h2></div>
        <div class="service-next-actions reveal"><a class="contact-button" href="${path(root, `start-a-project/index.html?service=${service.slug}`)}">Start this project <span>↗</span></a><a class="service-contact-link" href="${path(root, "contact/index.html")}">Ask a question <span>↗</span></a></div>
      </section>
      <section class="other-services-section">
        <div class="other-services-head reveal"><span>EXPLORE OTHER SERVICES</span><a href="${path(root, "index.html")}#services">View overview ↗</a></div>
        <div class="other-services-grid">${others.map(item => `<a class="other-service-card reveal" href="${path(root, `services/${item.slug}/index.html`)}"><span>${item.number}</span><strong>${item.title}</strong><b aria-hidden="true">↗</b></a>`).join("")}</div>
      </section>
      ${footer(root)}`;
  }

  function whatsappUrl(message) {
    const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
    return `https://wa.me/${digits ? digits : ""}?text=${encodeURIComponent(message)}`;
  }

  function initialiseForms() {
    const queryService = new URLSearchParams(window.location.search).get("service");
    if (queryService) {
      document.querySelectorAll('select[name="service"]').forEach((select) => {
        const option = Array.from(select.options).find((item) => item.dataset.slug === queryService);
        if (option) select.value = option.value;
      });
    }

    document.querySelectorAll("[data-whatsapp-form]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const mode = form.dataset.mode;
        const lines = mode === "project"
          ? [
              "Hi Growth Studio, I would like to start a project.", "",
              `Name: ${data.get("name") || ""}`,
              `Business: ${data.get("business") || ""}`,
              `Location: ${data.get("location") || ""}`,
              `Service: ${data.get("service") || ""}`,
              `Budget range: ${data.get("budget") || ""}`,
              `Preferred timeline: ${data.get("timeline") || ""}`,
              `Current website: ${data.get("website") || "Not shared"}`,
              `Main goal: ${data.get("goal") || ""}`,
              `Current challenge: ${data.get("challenge") || ""}`,
            ]
          : [
              "Hi Growth Studio, I would like to discuss a project.", "",
              `Name: ${data.get("name") || ""}`,
              `Business: ${data.get("business") || ""}`,
              `Interested in: ${data.get("service") || ""}`,
              `Message: ${data.get("message") || ""}`,
            ];
        window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
      });
    });

    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      link.href = whatsappUrl("Hi Growth Studio, I would like to discuss a digital growth project.");
    });
  }

  function initialiseNavigation() {
    document.querySelectorAll(".site-header").forEach((siteHeader) => {
      const button = siteHeader.querySelector(".menu-toggle");
      const nav = siteHeader.querySelector("nav");
      if (!button || !nav) return;

      const close = () => {
        nav.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation");
        button.textContent = "MENU";
        document.body.classList.remove("menu-open");
      };

      button.addEventListener("click", () => {
        const open = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", open);
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
        button.textContent = open ? "CLOSE" : "MENU";
        document.body.classList.toggle("menu-open", open);
      });
      nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
      window.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
    });
  }

  function initialiseMotion() {
    const root = document.documentElement;
    const updateProgress = () => {
      const distance = root.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? window.scrollY / distance : 0;
      root.style.setProperty("--scroll-progress", String(progress));
      root.style.setProperty("--logo-shift", `${progress * 3}px`);
    };

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.classList.remove("reveal-ready");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

      document.querySelectorAll(".reveal").forEach((item) => {
        const box = item.getBoundingClientRect();
        if (box.top < window.innerHeight * 0.95 && box.bottom > 0) item.classList.add("is-visible");
        else {
          item.classList.add("reveal-ready");
          observer.observe(item);
        }
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  if (document.body.dataset.page === "service") renderServicePage();
  initialiseNavigation();
  initialiseForms();
  initialiseMotion();
})();
