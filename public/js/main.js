/* =========================================================
   Siramine Business Services — site script
   - FR/EN translations (data-i18n / data-i18n-attr)
   - Smooth scrolling (Lenis, with native fallback)
   - Header states, scroll-reveal, hero parallax
   - Fleet carousel: rounded cards, snap, drag, dots, arrows, autoplay
   ========================================================= */
(function () {
  "use strict";

  var translations = {
    fr: {
      meta_title: "Siramine Business Services (SBS) — Commerce, Transport & Location de véhicules à Dakar",
      meta_desc: "Siramine Business Services (SBS) : commerce général, import-export, transport, logistique, location de véhicules avec ou sans chauffeur, investissement et restauration à Dakar.",
      skip_link: "Aller au contenu",
      nav_services: "Services",
      nav_fleet: "Flotte",
      nav_about: "À propos",
      nav_products: "Produits",
      nav_contact: "Contact",
      nav_cta: "Écrire sur WhatsApp",

      hero_kicker: "Dakar · Sénégal",
      hero_title: "Vos affaires avancent.",
      hero_subtitle: "Commerce, import-export, transport, logistique, location de véhicules avec ou sans chauffeur et restauration : Siramine Business Services accompagne entreprises et particuliers à Dakar, avec rigueur et proximité.",
      hero_cta_primary: "Voir la flotte",
      hero_cta_secondary: "Nos services",
      hero_stat1_label: "Immatriculée à Dakar",
      hero_stat2_label: "Domaines d'activité",
      hero_stat3_label: "Véhicules en flotte",
      hero_stat4_label: "Entreprise sénégalaise",

      trust_1: "Entreprise individuelle immatriculée",
      trust_2: "Paiement par virement, Wave ou Orange Money",

      services_kicker: "Ce que nous faisons",
      services_title: "Nos domaines d'activité",
      services_subtitle: "Huit domaines d'activité, une même exigence de qualité et de sérieux.",
      s1_title: "Commerce général",
      s1_desc: "Achat, vente et distribution de biens variés pour entreprises et particuliers.",
      s2_title: "Import / Export",
      s2_desc: "Sourcing international et exportation de marchandises, gestion des formalités douanières.",
      s3_title: "Prestations de services",
      s3_desc: "Accompagnement sur mesure pour vos projets commerciaux et administratifs, incluant le développement de solutions numériques (applications, automatisation, outils sur mesure).",
      s4_title: "Transport routier &amp; logistique transit",
      s4_desc: "Acheminement de marchandises et gestion du transit sur les grands axes régionaux.",
      s5_title: "Solutions logistiques",
      s5_desc: "Entreposage, gestion de flux et optimisation de la chaîne d'approvisionnement.",
      s6_title: "Partenariat pour l'investissement",
      s6_desc: "Structuration de partenariats et mise en relation pour projets d'investissement.",
      s7_title: "Restauration",
      s7_desc: "Services de restauration pensés pour la qualité et l'hospitalité sénégalaise.",
      s8_title: "Location de véhicules avec ou sans chauffeur",
      s8_desc: "Berlines et crossover avec ou sans chauffeur pour vos déplacements à Dakar : flotte Kia entretenue, disponible sur demande.",
      s8_cta: "Voir la flotte",
      scta_kicker: "Un projet ?",
      scta_title: "Parlons de votre besoin.",
      scta_link: "Nous contacter",

      fleet_kicker: "Notre flotte",
      fleet_title: "Location de véhicules avec ou sans chauffeur",
      fleet_subtitle: "Quatre véhicules disponibles à la location avec ou sans chauffeur à Dakar. Tarifs sur demande.",
      fleet_available: "Disponible",
      fleet_soon: "Bientôt disponible",
      fleet_book: "Réserver sur WhatsApp",
      fleet_notify: "Être informé",
      fleet_note: "Tarifs sur demande · Réservation par WhatsApp ou par téléphone au <a href=\"tel:+221785295034\">+221 78 529 50 34</a>",
      spec_engine: "Moteur",
      spec_power: "Puissance",
      spec_gearbox: "Boîte",
      spec_seats: "Places",
      gear_6: "Automatique · 6 rapports",
      car1_cat: "Crossover",
      car1_line: "2018 · Diesel · Boîte automatique",
      car1_desc: "Crossover compact et maniable, idéal pour la ville comme pour la route. Sobre en carburant et agile au quotidien.",
      car1_gearbox: "Automatique · 7 DCT",
      car1_f1: "Faible consommation",
      car1_f2: "Traction (FWD)",
      car2_cat: "Berline executive",
      car2_line: "2017 · Hybride essence-électrique · Boîte automatique",
      car2_desc: "Grande berline hybride, silencieuse et raffinée : sièges cuir et confort exécutif pour vos déplacements d'affaires.",
      car2_engine: "2.4L GDi + électrique",
      car2_power: "≈ 193 ch combinés",
      car2_f1: "Sièges cuir",
      car2_f2: "Silence à bord",
      car2_f3: "Mémoire de position",
      car3_cat: "Berline full option",
      car3_line: "2017 · Essence · Boîte automatique · Full option",
      car3_desc: "Berline executive entièrement équipée, toit ouvrant et finition soignée : confort et prestige pour vos trajets professionnels.",
      car3_engine: "2.4L GDi essence",
      car3_f2: "Toit ouvrant",
      car3_f3: "Design executive",
      car4_cat: "Van 12 places",
      car4_line: "2018 · Diesel · Boîte automatique",
      car4_desc: "Minibus 12 places pour vos transferts de groupe, événements et déplacements professionnels à Dakar : avec chauffeur uniquement.",
      car4_engine: "2.5L CRDi diesel",
      car4_gearbox: "Automatique",
      car4_f1: "Avec chauffeur uniquement",
      car4_f2: "Idéal groupes & événements",

      about_kicker: "À propos",
      about_title: "Une entreprise sénégalaise, bâtie sur la confiance",
      about_body_1: "Immatriculée à Dakar en 2025, Siramine Business Services (SBS) part d'une conviction simple : entreprises et particuliers méritent un partenaire fiable, réactif et proche du terrain, pour le commerce comme pour la logistique ou l'investissement.",
      about_body_2: "Du commerce général à l'import-export, du transport à la location de véhicules et à la restauration, nous construisons une offre intégrée pour accompagner nos clients à chaque étape de leur activité, et nous investissons déjà dans les solutions technologiques de demain.",
      value1_title: "Intégrité",
      value1_desc: "Des engagements tenus et une gestion transparente, à chaque transaction.",
      value2_title: "Fiabilité",
      value2_desc: "Des délais respectés et des marchandises livrées, sans compromis.",
      value3_title: "Excellence",
      value3_desc: "Un service soigné, du premier contact jusqu'à la livraison finale.",
      value4_title: "Proximité client",
      value4_desc: "Une écoute attentive et des solutions taillées pour chaque client.",
      value5_title: "Vision panafricaine",
      value5_desc: "Un ancrage à Dakar, une ambition tournée vers l'Afrique de l'Ouest.",
      value6_title: "Innovation",
      value6_desc: "Nous investissons dans la technologie pour mieux servir nos clients.",

      products_kicker: "Innovation",
      products_title: "Produits &amp; solutions que nous construisons",
      products_subtitle: "Au-delà de nos services traditionnels, nous investissons dans des outils numériques pour digitaliser le commerce sénégalais.",
      p1_badge: "En ligne · v2.0",
      p1_tagline: "« Le Vendeur » : l'assistant IA 100% WhatsApp pour les commerces de quartier à Dakar.",
      p1_desc: "Entièrement reconstruit en Python, JaaykatBi v2.0 est un assistant commercial IA conçu pour les alimentations et boutiques de Dakar. Tout se passe sur WhatsApp : catalogue produits, prise de commande et administration marchande, sans application à installer.",
      p1_feat1: "Assistant 100% WhatsApp, aucune application à installer",
      p1_feat2: "Catalogue produits et réponses aux questions en conversation naturelle",
      p1_feat3: "Prise de commande directement dans la discussion WhatsApp",
      p1_feat4: "Administration marchande gérée depuis WhatsApp, avec page d'onboarding dédiée",
      p1_cta: "Visiter jaaykatbi.app ↗",
      p2_badge: "Bientôt",
      p2_title: "Prochaine solution",
      p2_tagline: "De nouveaux outils numériques, en cours de conception.",
      p2_desc: "Nous travaillons sur de nouvelles solutions pour digitaliser davantage notre offre logistique et commerciale. Revenez bientôt, ou contactez-nous pour être informé en priorité.",

      reg_kicker: "Transparence",
      reg_title: "Immatriculation officielle",
      reg_subtitle: "Siramine Business Services est une entreprise individuelle légalement immatriculée au Sénégal.",
      reg_denom: "Dénomination",
      reg_commercial: "Nom commercial",
      reg_regime: "Régime juridique",
      reg_regime_value: "Entreprise individuelle",
      reg_date: "Date d'immatriculation",

      contact_kicker: "Parlons-en",
      contact_title: "Contactez-nous",
      contact_subtitle: "Une question, un projet, une réservation ? Nous vous répondons rapidement.",
      contact_address_label: "Adresse",
      contact_phone_label: "Téléphone · WhatsApp",
      contact_email_label: "E-mail",
      contact_whatsapp: "Écrire sur WhatsApp",
      form_name: "Nom complet",
      form_email: "Adresse e-mail",
      form_message: "Votre message",
      form_submit: "Envoyer le message",

      footer_signature: "Vos affaires avancent.",
      footer_blurb: "Commerce général, import-export, prestations de services et solutions numériques, transport, logistique, location de véhicules avec ou sans chauffeur, investissement et restauration, au service des entreprises et particuliers depuis Dakar.",
      footer_rights: "© 2026 Siramine Business Services. Tous droits réservés.",

      aria_prev: "Véhicule précédent",
      aria_next: "Véhicule suivant",
      aria_dot: "Afficher le véhicule",
      lang_switch: "Switch to English"
    },

    en: {
      meta_title: "Siramine Business Services (SBS) — Trade, Transport & Vehicle Rental in Dakar",
      meta_desc: "Siramine Business Services (SBS): general trade, import-export, transport, logistics, vehicle rental with or without driver, investment and catering in Dakar, Senegal.",
      skip_link: "Skip to content",
      nav_services: "Services",
      nav_fleet: "Fleet",
      nav_about: "About",
      nav_products: "Products",
      nav_contact: "Contact",
      nav_cta: "Message us on WhatsApp",

      hero_kicker: "Dakar · Senegal",
      hero_title: "Vos affaires avancent.",
      hero_subtitle: "Trade, import-export, transport, logistics, vehicle rental with or without driver, and catering: Siramine Business Services supports businesses and individuals in Dakar with rigour and a personal touch.",
      hero_cta_primary: "See the fleet",
      hero_cta_secondary: "Our services",
      hero_stat1_label: "Registered in Dakar",
      hero_stat2_label: "Business lines",
      hero_stat3_label: "Vehicles in the fleet",
      hero_stat4_label: "Senegalese company",

      trust_1: "Registered sole proprietorship",
      trust_2: "Pay by bank transfer, Wave or Orange Money",

      services_kicker: "What we do",
      services_title: "Our business lines",
      services_subtitle: "Eight business lines, one standard of quality and reliability.",
      s1_title: "General trade",
      s1_desc: "Buying, selling and distributing a wide range of goods for businesses and individuals.",
      s2_title: "Import / Export",
      s2_desc: "International sourcing and export of goods, including customs formalities.",
      s3_title: "Professional services",
      s3_desc: "Tailored support for your business and administrative projects, including digital solutions (apps, automation, custom tools).",
      s4_title: "Road transport &amp; transit logistics",
      s4_desc: "Freight forwarding and transit management on the main regional routes.",
      s5_title: "Logistics solutions",
      s5_desc: "Warehousing, flow management and supply chain optimisation.",
      s6_title: "Investment partnership",
      s6_desc: "Structuring partnerships and connecting partners for investment projects.",
      s7_title: "Catering",
      s7_desc: "Catering services built on quality and Senegalese hospitality.",
      s8_title: "Vehicle rental with or without driver",
      s8_desc: "Sedans and a crossover, with or without driver, for your trips in Dakar: a well-maintained Kia fleet, available on request.",
      s8_cta: "See the fleet",
      scta_kicker: "A project?",
      scta_title: "Tell us what you need.",
      scta_link: "Contact us",

      fleet_kicker: "Our fleet",
      fleet_title: "Vehicle rental with or without driver",
      fleet_subtitle: "Four vehicles available for rent with or without driver in Dakar. Rates on request.",
      fleet_available: "Available",
      fleet_soon: "Coming soon",
      fleet_book: "Book on WhatsApp",
      fleet_notify: "Notify me",
      fleet_note: "Rates on request · Book on WhatsApp or by phone at <a href=\"tel:+221785295034\">+221 78 529 50 34</a>",
      spec_engine: "Engine",
      spec_power: "Power",
      spec_gearbox: "Gearbox",
      spec_seats: "Seats",
      gear_6: "Automatic · 6-speed",
      car1_cat: "Crossover",
      car1_line: "2018 · Diesel · Automatic",
      car1_desc: "A compact, nimble crossover, as good in town as on the road. Fuel-efficient and easy to drive every day.",
      car1_gearbox: "Automatic · 7 DCT",
      car1_f1: "Low fuel use",
      car1_f2: "Front-wheel drive",
      car2_cat: "Executive sedan",
      car2_line: "2017 · Petrol-electric hybrid · Automatic",
      car2_desc: "A large, quiet and refined hybrid sedan: leather seats and executive comfort for your business trips.",
      car2_engine: "2.4L GDi + electric",
      car2_power: "≈ 193 hp combined",
      car2_f1: "Leather seats",
      car2_f2: "Quiet cabin",
      car2_f3: "Memory seats",
      car3_cat: "Fully loaded sedan",
      car3_line: "2017 · Petrol · Automatic · Fully loaded",
      car3_desc: "A fully equipped executive sedan with sunroof and careful finish: comfort and prestige for your business travel.",
      car3_engine: "2.4L GDi petrol",
      car3_f2: "Sunroof",
      car3_f3: "Executive design",
      car4_cat: "12-seat van",
      car4_line: "2018 · Diesel · Automatic",
      car4_desc: "A 12-seat minibus for group transfers, events and business travel in Dakar: chauffeur only, no self-drive.",
      car4_engine: "2.5L CRDi diesel",
      car4_gearbox: "Automatic",
      car4_f1: "Chauffeur only",
      car4_f2: "Ideal for groups & events",

      about_kicker: "About us",
      about_title: "A Senegalese company built on trust",
      about_body_1: "Registered in Dakar in 2025, Siramine Business Services (SBS) starts from a simple belief: businesses and individuals deserve a partner who is reliable, responsive and close to the ground, for trade, logistics and investment alike.",
      about_body_2: "From general trade to import-export, from transport to vehicle rental and catering, we are building an integrated offer that supports our clients at every stage of their business, and we are already investing in tomorrow's technology.",
      value1_title: "Integrity",
      value1_desc: "Commitments kept and transparent management in every transaction.",
      value2_title: "Reliability",
      value2_desc: "Deadlines met and goods delivered, without compromise.",
      value3_title: "Excellence",
      value3_desc: "Careful service from first contact to final delivery.",
      value4_title: "Client proximity",
      value4_desc: "Attentive listening and solutions tailored to each client.",
      value5_title: "Pan-African vision",
      value5_desc: "Rooted in Dakar, with an ambition that looks to West Africa.",
      value6_title: "Innovation",
      value6_desc: "We invest in technology to serve our clients better.",

      products_kicker: "Innovation",
      products_title: "Products &amp; solutions we build",
      products_subtitle: "Beyond our core services, we invest in digital tools to modernise Senegalese commerce.",
      p1_badge: "Live · v2.0",
      p1_tagline: "“The Seller”: the 100% WhatsApp AI assistant for neighbourhood shops in Dakar.",
      p1_desc: "Fully rebuilt in Python, JaaykatBi v2.0 is an AI sales assistant designed for Dakar's grocery stores and shops. Everything happens on WhatsApp: product catalogue, order taking and merchant administration, with no app to install.",
      p1_feat1: "100% WhatsApp assistant, no app to install",
      p1_feat2: "Product catalogue and answers in natural conversation",
      p1_feat3: "Orders taken directly in the WhatsApp chat",
      p1_feat4: "Merchant admin managed from WhatsApp, with a dedicated onboarding page",
      p1_cta: "Visit jaaykatbi.app ↗",
      p2_badge: "Coming soon",
      p2_title: "Next solution",
      p2_tagline: "New digital tools, in design.",
      p2_desc: "We are working on new solutions to further digitise our logistics and trade offer. Check back soon, or contact us to hear first.",

      reg_kicker: "Transparency",
      reg_title: "Official registration",
      reg_subtitle: "Siramine Business Services is a sole proprietorship legally registered in Senegal.",
      reg_denom: "Registered name",
      reg_commercial: "Trade name",
      reg_regime: "Legal form",
      reg_regime_value: "Sole proprietorship",
      reg_date: "Registration date",

      contact_kicker: "Let's talk",
      contact_title: "Contact us",
      contact_subtitle: "A question, a project, a booking? We reply quickly.",
      contact_address_label: "Address",
      contact_phone_label: "Phone · WhatsApp",
      contact_email_label: "Email",
      contact_whatsapp: "Message us on WhatsApp",
      form_name: "Full name",
      form_email: "Email address",
      form_message: "Your message",
      form_submit: "Send message",

      footer_signature: "Vos affaires avancent.",
      footer_blurb: "General trade, import-export, professional services and digital solutions, transport, logistics, vehicle rental with or without driver, investment and catering, serving businesses and individuals from Dakar.",
      footer_rights: "© 2026 Siramine Business Services. All rights reserved.",

      aria_prev: "Previous vehicle",
      aria_next: "Next vehicle",
      aria_dot: "Show vehicle",
      lang_switch: "Passer en français"
    }
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var currentLang = store.get("sbs-lang") === "en" ? "en" : "fr";
  var lenis = null;

  /* ---------- i18n ---------- */
  function applyLang(lang) {
    var dict = translations[lang];
    if (!dict) return;
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var parts = el.getAttribute("data-i18n-attr").split(":");
      if (dict[parts[1]] !== undefined) el.setAttribute(parts[0], dict[parts[1]]);
    });
    if (dict.meta_title) document.title = dict.meta_title;
    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = lang === "fr" ? "EN" : "FR";
      toggle.setAttribute("aria-label", dict.lang_switch);
    }
    var prev = document.querySelector("[data-carousel-prev]");
    var next = document.querySelector("[data-carousel-next]");
    if (prev) prev.setAttribute("aria-label", dict.aria_prev);
    if (next) next.setAttribute("aria-label", dict.aria_next);
    document.querySelectorAll(".carousel-dot").forEach(function (d, i) {
      d.setAttribute("aria-label", dict.aria_dot + " " + (i + 1));
    });
    store.set("sbs-lang", lang);
    currentLang = lang;
  }

  /* ---------- Smooth scroll ---------- */
  function initSmoothScroll() {
    var header = document.querySelector(".site-header");
    var offset = function () { return header ? -header.offsetHeight + 1 : 0; };

    if (!reduceMotion && window.Lenis) {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4
      });
      var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { offset: id === "#top" ? 0 : offset(), duration: 1.4 });
        } else {
          var y = target.getBoundingClientRect().top + window.pageYOffset + (id === "#top" ? 0 : offset());
          window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
        }
        if (history.replaceState) history.replaceState(null, "", id);
      });
    });
  }

  function onScroll(fn) {
    if (lenis) lenis.on("scroll", function () { fn(window.pageYOffset); });
    else window.addEventListener("scroll", function () { fn(window.pageYOffset); }, { passive: true });
    fn(window.pageYOffset);
  }

  /* ---------- Header: solid on scroll, hide on scroll down ---------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    var last = 0;
    onScroll(function (y) {
      header.classList.toggle("is-scrolled", y > 40);
      if (!header.classList.contains("nav-open")) {
        header.classList.toggle("is-hidden", y > 480 && y > last + 4);
        if (y < last - 4) header.classList.remove("is-hidden");
      }
      last = y;
    });

    var navToggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("main-nav");
    function setNav(open) {
      nav.classList.toggle("open", open);
      header.classList.toggle("nav-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (lenis) { open ? lenis.stop() : lenis.start(); }
    }
    navToggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });

    // current section highlight
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) { l.classList.toggle("is-current", l.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      links.forEach(function (l) { var s = document.querySelector(l.getAttribute("href")); if (s) io.observe(s); });
    }
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero parallax ---------- */
  function initParallax() {
    if (reduceMotion) return;
    var items = document.querySelectorAll("[data-parallax]");
    if (!items.length) return;
    onScroll(function (y) {
      if (y > window.innerHeight * 1.2) return;
      items.forEach(function (el) {
        var f = parseFloat(el.getAttribute("data-parallax")) || 0.15;
        el.style.transform = "translate3d(0," + (y * f).toFixed(1) + "px,0) rotate(" + (y * 0.006).toFixed(2) + "deg)";
      });
    });
  }

  /* ---------- Fleet carousel ---------- */
  function initCarousel(root) {
    var track = root.querySelector("[data-carousel-track]");
    var slides = Array.prototype.slice.call(track.children);
    var dotsWrap = root.querySelector("[data-carousel-dots]");
    var section = root.closest("section") || document;
    var prev = section.querySelector("[data-carousel-prev]");
    var next = section.querySelector("[data-carousel-next]");
    var active = 0, timer = null, paused = false, inView = false;

    // image fallback: branded placeholder if a photo is missing
    slides.forEach(function (s) {
      var img = s.querySelector("img");
      if (!img) return;
      var miss = function () { img.classList.add("is-missing"); };
      img.addEventListener("error", miss);
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) miss();
    });

    var dots = slides.map(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "carousel-dot";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", translations[currentLang].aria_dot + " " + (i + 1));
      b.addEventListener("click", function () { goTo(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });

    function padLeft() { return parseFloat(getComputedStyle(track).paddingLeft) || 0; }
    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var left = slides[i].offsetLeft - padLeft();
      track.scrollTo({ left: left, behavior: reduceMotion ? "auto" : "smooth" });
    }
    function update() {
      var anchor = track.scrollLeft + padLeft();
      var best = 0, bestD = Infinity;
      slides.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft - anchor);
        if (d < bestD) { bestD = d; best = i; }
      });
      // at the far right end, the last slide is the active one
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = slides.length - 1;
      active = best;
      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === best);
        s.setAttribute("aria-current", i === best ? "true" : "false");
      });
      dots.forEach(function (d, i) { d.setAttribute("aria-selected", i === best ? "true" : "false"); });
      if (prev) prev.disabled = best === 0;
      if (next) next.disabled = best === slides.length - 1;
    }

    var ticking = false;
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", update);

    if (prev) prev.addEventListener("click", function () { goTo(active - 1); restart(); });
    if (next) next.addEventListener("click", function () { goTo(active + 1); restart(); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(active + 1); restart(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(active - 1); restart(); }
    });
    // clicking a side card brings it to the front
    slides.forEach(function (s, i) {
      s.addEventListener("click", function (e) {
        if (i !== active && !e.target.closest("a")) { e.preventDefault(); goTo(i); restart(); }
      });
    });

    // mouse drag with momentum (touch uses native scrolling)
    var down = false, startX = 0, startLeft = 0, lastX = 0, lastT = 0, vel = 0, moved = false;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false;
      startX = lastX = e.clientX; startLeft = track.scrollLeft; lastT = performance.now(); vel = 0;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add("is-dragging"); }
      if (!moved) return;
      track.scrollLeft = startLeft - dx;
      var now = performance.now();
      vel = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX; lastT = now;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      if (!moved) return;
      track.classList.remove("is-dragging");
      // choose the slide in the throw direction
      var target = active;
      if (vel < -0.25) target = Math.max(active, nearestIndex() + 1);
      else if (vel > 0.25) target = Math.min(active, nearestIndex() - 1);
      else target = nearestIndex();
      goTo(target);
      restart();
      // swallow the click that follows a drag
      track.addEventListener("click", function stop(ev) { ev.preventDefault(); ev.stopPropagation(); track.removeEventListener("click", stop, true); }, true);
    });
    function nearestIndex() {
      var anchor = track.scrollLeft + padLeft(), best = 0, bestD = Infinity;
      slides.forEach(function (s, i) { var d = Math.abs(s.offsetLeft - anchor); if (d < bestD) { bestD = d; best = i; } });
      return best;
    }

    // autoplay: only while visible and not being used
    function tick() { if (!paused && inView) goTo(active >= slides.length - 1 ? 0 : active + 1); }
    function restart() { clearInterval(timer); if (!reduceMotion) timer = setInterval(tick, 5500); }
    root.addEventListener("mouseenter", function () { paused = true; });
    root.addEventListener("mouseleave", function () { paused = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function () { paused = false; });
    track.addEventListener("touchstart", function () { paused = true; restart(); setTimeout(function () { paused = false; }, 8000); }, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { inView = en[0].isIntersecting; }, { threshold: 0.35 }).observe(root);
    } else { inView = true; }

    update();
    restart();
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(currentLang);
    var toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.addEventListener("click", function () { applyLang(currentLang === "fr" ? "en" : "fr"); });

    initSmoothScroll();
    initHeader();
    initReveal();
    initParallax();
    document.querySelectorAll("[data-carousel]").forEach(initCarousel);
  });
})();
