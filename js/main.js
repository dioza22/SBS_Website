(function () {
  "use strict";

  var translations = {
    fr: {
      meta_title: "Siramine Business Services (S.B.S.) — Commerce, Transport & Investissement à Dakar",
      meta_desc: "Siramine Business Services (S.B.S.) — commerce général, import/export, transport routier, logistique, location de véhicules avec ou sans chauffeur, partenariat d'investissement et restauration. Basée à Dakar, Sénégal.",
      skip_link: "Aller au contenu",
      nav_about: "À propos",
      nav_services: "Services",
      nav_fleet: "Flotte",
      nav_products: "Produits",
      nav_registration: "Immatriculation",
      nav_contact: "Contact",
      nav_cta: "Nous contacter",

      hero_kicker: "DAKAR · SÉNÉGAL",
      hero_title: "Votre partenaire de confiance pour le commerce, la logistique & l'investissement",
      hero_subtitle: "Siramine Business Services accompagne entreprises et particuliers dans le commerce général, l'import-export, le transport, la logistique, l'investissement et la restauration — avec rigueur et proximité.",
      hero_cta_primary: "Découvrir nos services",
      hero_cta_secondary: "Nous contacter",
      hero_stat1_label: "Immatriculée à Dakar",
      hero_stat2_label: "Domaines d'activité",
      hero_stat3_label: "Entreprise sénégalaise",

      trust_strip: "Entreprise individuelle immatriculée · RCCM SN DKR 2025 A 38956 · NINEA 005147758 · Dakar, Sénégal",

      about_kicker: "À propos de nous",
      about_title: "Une entreprise sénégalaise, bâtie sur la confiance",
      about_body_1: "Fondée par Mamadou Sadio et immatriculée à Dakar, Siramine Business Services (S.B.S.) est née d'une conviction simple : le commerce, la logistique et l'investissement méritent des partenaires fiables, réactifs et proches du terrain.",
      about_body_2: "Du commerce général à l'import-export, en passant par le transport routier, la logistique transit et la restauration, nous construisons une offre intégrée pour accompagner nos clients à chaque étape de leur activité — et nous investissons déjà dans les solutions technologiques de demain.",
      about_founder_label: "Gérant",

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

      services_kicker: "Ce que nous faisons",
      services_title: "Nos domaines d'activité",
      services_subtitle: "Huit domaines d'activité, une même exigence de qualité et de sérieux.",
      s1_title: "Commerce Général",
      s1_desc: "Achat, vente et distribution de biens variés pour entreprises et particuliers.",
      s2_title: "Import / Export",
      s2_desc: "Sourcing international et exportation de marchandises, gestion des formalités douanières.",
      s3_title: "Prestations de Services",
      s3_desc: "Accompagnement sur mesure pour vos projets commerciaux et administratifs, incluant le développement de solutions numériques (applications, automatisation, outils sur mesure).",
      s4_title: "Transport Routier & Logistique Transit",
      s4_desc: "Acheminement de marchandises et gestion du transit sur les grands axes régionaux.",
      s5_title: "Solutions Logistiques",
      s5_desc: "Entreposage, gestion de flux et optimisation de la chaîne d'approvisionnement.",
      s6_title: "Partenariat pour l'Investissement",
      s6_desc: "Structuration de partenariats et mise en relation pour projets d'investissement.",
      s7_title: "Restauration",
      s7_desc: "Services de restauration pensés pour la qualité et l'hospitalité sénégalaise.",
      s8_title: "Location de Véhicules avec ou sans Chauffeur",
      s8_desc: "Berlines et crossover avec ou sans chauffeur pour vos déplacements à Dakar — flotte Kia entretenue, disponible sur demande.",

      fleet_kicker: "Notre flotte",
      fleet_title: "Location de véhicules avec ou sans chauffeur",
      fleet_subtitle: "Trois véhicules disponibles à la location avec ou sans chauffeur à Dakar — une berline hybride, une berline essence full-option et un crossover compact. Tarifs sur demande.",
      fleet_available: "Disponible",
      fleet_cta: "Réserver",
      fleet_note: "Tarifs sur demande · Réservation par téléphone au +221 76 557 56 73",
      fleet_spec_engine: "Moteur",
      fleet_spec_power: "Puissance",
      fleet_spec_gearbox: "Boîte",
      fleet_spec_seats: "Places",

      fleet1_category: "Crossover",
      fleet1_meta: "2018 · Diesel · Boîte automatique",
      fleet1_desc: "Crossover compact et maniable, idéal pour la ville comme pour la route. Sobre en carburant et agile au quotidien.",
      fleet1_gearbox: "Automatique · 7 DCT",
      fleet1_tag1: "Faible consommation",
      fleet1_tag2: "Traction (FWD)",
      fleet_stonic_alt: "Kia Stonic 2018, crossover gris disponible à la location avec ou sans chauffeur à Dakar",

      fleet2_category: "Berline Executive",
      fleet2_meta: "2017 · Hybride essence-électrique · Boîte automatique",
      fleet2_desc: "Grande berline hybride, silencieuse et raffinée — sièges cuir et confort exécutif pour vos déplacements d'affaires.",
      fleet2_power: "≈ 193 ch combinés",
      fleet2_gearbox: "Automatique · 6 rapports",
      fleet2_tag1: "Sièges cuir",
      fleet2_tag2: "Silence à bord",
      fleet2_tag3: "Mémoire de position",
      fleet_hybride_alt: "Kia K7 Hybride noire, berline executive disponible à la location avec ou sans chauffeur à Dakar",

      fleet3_category: "Berline Full Option",
      fleet3_meta: "2017 · Essence · Boîte automatique · Full option",
      fleet3_desc: "Berline executive entièrement équipée, toit ouvrant et finition soignée — confort et prestige pour vos trajets professionnels.",
      fleet3_gearbox: "Automatique · 6 rapports",
      fleet3_tag1: "Full option",
      fleet3_tag2: "Toit ouvrant",
      fleet3_tag3: "Design executive",
      fleet_essence_alt: "Kia K7 Essence noire, berline full option disponible à la location avec ou sans chauffeur à Dakar",

      products_kicker: "Innovation",
      products_title: "Produits & solutions que nous construisons",
      products_subtitle: "Au-delà de nos services traditionnels, nous investissons dans des outils numériques pour digitaliser le commerce sénégalais.",
      p1_badge: "En ligne · v2.0",
      p1_tagline: "« Le Vendeur » — l'assistant IA 100% WhatsApp pour les commerces de quartier à Dakar.",
      p1_desc: "Entièrement reconstruit en Python, JaaykatBi v2.0 est un assistant commercial IA conçu pour les alimentations et boutiques de Dakar. Tout se passe sur WhatsApp : catalogue produits, prise de commande et administration marchande — sans application à installer.",
      p1_feat1: "Assistant 100% WhatsApp — aucune application à installer",
      p1_feat2: "Catalogue produits et réponses aux questions en conversation naturelle",
      p1_feat3: "Prise de commande directement dans la discussion WhatsApp",
      p1_feat4: "Administration marchande gérée depuis WhatsApp, avec page d'onboarding dédiée",
      p1_cta: "Visiter jaaykatbi.app ↗",
      p2_badge: "Bientôt",
      p2_title: "Prochaine solution",
      p2_tagline: "De nouveaux outils numériques, en cours de conception.",
      p2_desc: "Nous travaillons sur de nouvelles solutions pour digitaliser davantage notre offre logistique et commerciale. Revenez bientôt — ou contactez-nous pour être informé en priorité.",

      reg_kicker: "Transparence",
      reg_title: "Immatriculation officielle",
      reg_subtitle: "Siramine Business Services est une entreprise individuelle légalement immatriculée au Sénégal.",
      reg_denom: "Dénomination",
      reg_commercial: "Nom commercial",
      reg_regime: "Régime juridique",
      reg_regime_value: "Entreprise Individuelle",
      reg_date: "Date d'immatriculation",

      contact_kicker: "Parlons-en",
      contact_title: "Contactez-nous",
      contact_subtitle: "Une question, un projet, un partenariat ? Notre équipe vous répond rapidement.",
      contact_address_label: "Adresse",
      contact_phone_label: "Téléphone",
      contact_email_label: "E-mail",
      form_name: "Nom complet",
      form_email: "Adresse e-mail",
      form_message: "Votre message",
      form_submit: "Envoyer le message",

      footer_blurb: "Commerce général, import/export, prestations de services & solutions numériques, transport, logistique, location de véhicules avec ou sans chauffeur, investissement & restauration — au service des entreprises et particuliers depuis Dakar.",
      footer_rights: "© 2026 Siramine Business Services. Tous droits réservés.",
      footer_made: "Fait avec ❤️ à Dakar 🇸🇳"
    },

    en: {
      meta_title: "Siramine Business Services (S.B.S.) — Trade, Transport & Investment in Dakar",
      meta_desc: "Siramine Business Services (S.B.S.) — general trade, import/export, road transport, logistics, car rental with or without a driver, investment partnership and hospitality. Based in Dakar, Senegal.",
      skip_link: "Skip to content",
      nav_about: "About",
      nav_services: "Services",
      nav_fleet: "Fleet",
      nav_products: "Products",
      nav_registration: "Registration",
      nav_contact: "Contact",
      nav_cta: "Contact Us",

      hero_kicker: "DAKAR · SENEGAL",
      hero_title: "Your trusted partner for trade, logistics & investment",
      hero_subtitle: "Siramine Business Services supports businesses and individuals across general trade, import-export, transport, logistics, investment and hospitality — with rigor and a personal touch.",
      hero_cta_primary: "Explore our services",
      hero_cta_secondary: "Contact us",
      hero_stat1_label: "Registered in Dakar",
      hero_stat2_label: "Business lines",
      hero_stat3_label: "Senegalese-owned",

      trust_strip: "Registered sole proprietorship · RCCM SN DKR 2025 A 38956 · NINEA 005147758 · Dakar, Senegal",

      about_kicker: "About us",
      about_title: "A Senegalese company, built on trust",
      about_body_1: "Founded by Mamadou Sadio and registered in Dakar, Siramine Business Services (S.B.S.) was built on a simple conviction: trade, logistics and investment deserve partners who are reliable, responsive, and close to the ground.",
      about_body_2: "From general trade to import-export, road transport, logistics transit and hospitality, we're building an integrated offer to support our clients at every stage of their business — and we're already investing in tomorrow's technology solutions.",
      about_founder_label: "Managing Director",

      value1_title: "Integrity",
      value1_desc: "Commitments kept and transparent management, in every transaction.",
      value2_title: "Reliability",
      value2_desc: "Deadlines met and goods delivered, without compromise.",
      value3_title: "Excellence",
      value3_desc: "Careful service, from first contact through final delivery.",
      value4_title: "Client-first",
      value4_desc: "Attentive listening and solutions tailored to every client.",
      value5_title: "Pan-African vision",
      value5_desc: "Rooted in Dakar, with ambition across West Africa.",
      value6_title: "Innovation",
      value6_desc: "We invest in technology to serve our clients better.",

      services_kicker: "What we do",
      services_title: "Our business lines",
      services_subtitle: "Eight business lines, one shared standard of quality and rigor.",
      s1_title: "General Trade",
      s1_desc: "Buying, selling and distributing a wide range of goods for businesses and individuals.",
      s2_title: "Import / Export",
      s2_desc: "International sourcing and export of goods, including customs formalities.",
      s3_title: "Professional Services",
      s3_desc: "Tailored support for your commercial and administrative projects, including custom digital solution development (apps, automation, bespoke tools).",
      s4_title: "Road Transport & Logistics Transit",
      s4_desc: "Freight movement and transit management along key regional routes.",
      s5_title: "Logistics Solutions",
      s5_desc: "Warehousing, flow management and supply chain optimization.",
      s6_title: "Investment Partnership",
      s6_desc: "Structuring partnerships and connections for investment projects.",
      s7_title: "Hospitality & Catering",
      s7_desc: "Catering and hospitality services rooted in Senegalese quality and warmth.",
      s8_title: "Car Rental — With or Without a Driver",
      s8_desc: "Sedans and a crossover, with or without a driver, for your travel in Dakar — a maintained Kia fleet, available on request.",

      fleet_kicker: "Our fleet",
      fleet_title: "Car rental, with or without a driver",
      fleet_subtitle: "Three vehicles available to rent, with or without a driver, in Dakar — a hybrid sedan, a fully-equipped petrol sedan, and a compact crossover. Rates on request.",
      fleet_available: "Available",
      fleet_cta: "Book now",
      fleet_note: "Rates on request · Book by phone at +221 76 557 56 73",
      fleet_spec_engine: "Engine",
      fleet_spec_power: "Power",
      fleet_spec_gearbox: "Gearbox",
      fleet_spec_seats: "Seats",

      fleet1_category: "Crossover",
      fleet1_meta: "2018 · Diesel · Automatic",
      fleet1_desc: "Compact, easy-to-drive crossover, equally at home in the city or on the open road. Fuel-efficient and agile day to day.",
      fleet1_gearbox: "Automatic · 7-speed DCT",
      fleet1_tag1: "Low fuel consumption",
      fleet1_tag2: "Front-wheel drive",
      fleet_stonic_alt: "2018 Kia Stonic, grey crossover available to rent, with or without a driver, in Dakar",

      fleet2_category: "Executive Sedan",
      fleet2_meta: "2017 · Petrol-electric hybrid · Automatic",
      fleet2_desc: "Large hybrid sedan, quiet and refined — leather rear seats with executive comfort for your business travel.",
      fleet2_power: "≈ 193 hp combined",
      fleet2_gearbox: "Automatic · 6-speed",
      fleet2_tag1: "Leather seats",
      fleet2_tag2: "Quiet cabin",
      fleet2_tag3: "Seat memory",
      fleet_hybride_alt: "Kia K7 Hybrid, black executive sedan available to rent, with or without a driver, in Dakar",

      fleet3_category: "Fully-Equipped Sedan",
      fleet3_meta: "2017 · Petrol · Automatic · Full option",
      fleet3_desc: "Fully-equipped executive sedan with sunroof and careful finish — comfort and presence for your professional travel.",
      fleet3_gearbox: "Automatic · 6-speed",
      fleet3_tag1: "Fully equipped",
      fleet3_tag2: "Sunroof",
      fleet3_tag3: "Executive design",
      fleet_essence_alt: "Kia K7 Essence, black fully-equipped sedan available to rent, with or without a driver, in Dakar",

      products_kicker: "Innovation",
      products_title: "Products & solutions we're building",
      products_subtitle: "Beyond our traditional services, we're investing in digital tools to help modernize Senegalese commerce.",
      p1_badge: "Live · v2.0",
      p1_tagline: "\"The Seller\" — the AI assistant that lives entirely on WhatsApp for Dakar's neighborhood shops.",
      p1_desc: "Fully rebuilt in Python, JaaykatBi v2.0 is an AI commerce assistant designed for Dakar grocery stores and boutiques. Everything happens on WhatsApp: product catalog, order-taking and merchant admin — no app to install.",
      p1_feat1: "100% WhatsApp-based — no app to install",
      p1_feat2: "Product catalog Q&A in natural conversation",
      p1_feat3: "Order-taking handled directly inside the WhatsApp chat",
      p1_feat4: "Merchant admin managed from WhatsApp, with a dedicated onboarding page",
      p1_cta: "Visit jaaykatbi.app ↗",
      p2_badge: "Coming Soon",
      p2_title: "Next solution",
      p2_tagline: "New digital tools, currently in the works.",
      p2_desc: "We're developing new solutions to further digitalize our logistics and commercial offering. Check back soon — or contact us to be notified first.",

      reg_kicker: "Transparency",
      reg_title: "Official registration",
      reg_subtitle: "Siramine Business Services is a sole proprietorship legally registered in Senegal.",
      reg_denom: "Registered name",
      reg_commercial: "Trade name",
      reg_regime: "Legal form",
      reg_regime_value: "Sole Proprietorship",
      reg_date: "Registration date",

      contact_kicker: "Let's talk",
      contact_title: "Get in touch",
      contact_subtitle: "A question, a project, a partnership? Our team responds quickly.",
      contact_address_label: "Address",
      contact_phone_label: "Phone",
      contact_email_label: "Email",
      form_name: "Full name",
      form_email: "Email address",
      form_message: "Your message",
      form_submit: "Send message",

      footer_blurb: "General trade, import/export, professional services & digital solutions, transport, logistics, car rental with or without a driver, investment & hospitality — serving businesses and individuals from Dakar.",
      footer_rights: "© 2026 Siramine Business Services. All rights reserved.",
      footer_made: "Made with ❤️ in Dakar 🇸🇳"
    }
  };

  var currentLang = localStorage.getItem("sbs-lang") || "fr";

  function applyLang(lang) {
    var dict = translations[lang];
    if (!dict) return;

    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-content");
      if (dict[key] !== undefined) {
        el.setAttribute("content", dict[key]);
      }
    });

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_desc) metaDesc.setAttribute("content", dict.meta_desc);
    if (dict.meta_title) document.title = dict.meta_title;

    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) toggleBtn.textContent = lang === "fr" ? "EN" : "FR";

    localStorage.setItem("sbs-lang", lang);
    currentLang = lang;
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(currentLang);

    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        applyLang(currentLang === "fr" ? "en" : "fr");
      });
    }

    var navToggle = document.getElementById("nav-toggle");
    var mainNav = document.getElementById("main-nav");
    if (navToggle && mainNav) {
      navToggle.addEventListener("click", function () {
        var open = mainNav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          mainNav.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  });
})();
