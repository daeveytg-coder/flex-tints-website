/* Flex Tints — vanilla JS behavior (ported from the Claude Design canvas component) */
(function () {
  'use strict';

  var ACCENT = '#E3131C';

  /* ---------------------------------------------------------------- */
  /* STATE                                                              */
  /* ---------------------------------------------------------------- */
  var state = {
    selectedVlt: '35',
    activeCategory: 'auto',
    autoFilm: 'nitro',
    quizStep: 0,
    quizWhere: null,
    quizPriority: null,
    submitted: false,
    drawerSubmitted: false,
    benefitOpen: {},
    faqOpen: {},
    statInfoOpen: null,
    selectedItem: null,
    quoteDrawerOpen: false,
    lightboxIndex: null,
    mobileMenuOpen: false,
    activeSection: null
  };

  /* ---------------------------------------------------------------- */
  /* DATA                                                               */
  /* ---------------------------------------------------------------- */
  var vltData = [
    { id: 'clear', label: 'Clear', vlt: 92, desc: "Virtually invisible film that still blocks UV and heat without changing how your glass looks." },
    { id: '70', label: '70%', vlt: 70, desc: "A light tint that keeps full factory visibility while cutting glare and heat." },
    { id: '50', label: '50%', vlt: 50, desc: "A balanced shade — visibly darker with easy everyday visibility." },
    { id: '35', label: '35%', vlt: 35, desc: "The most popular shade in Ohio — sleek, private, and street-legal on most vehicles." },
    { id: '20', label: '20%', vlt: 20, desc: "A deep, dramatic tint built for serious privacy and heat rejection." },
    { id: '5', label: '5%', vlt: 5, desc: "Near-blackout tint — the darkest legal option for rear windows." },
    { id: 'limo', label: 'Limo', vlt: 3, desc: "Limo-style blackout tint for maximum rear-window privacy." }
  ];

  var vehicleTypes = ['2-Door Coupe', 'Sedan', 'Regular-Cab Truck', 'Extended-Cab Truck', 'Crew-Cab Truck', 'Compact SUV', 'Midsize / 3-Row SUV', 'Full-Size / XL SUV', 'Minivan'];

  var filmData = {
    nitro: { name: 'NITRO — Carbon Tinting', desc: "Our entry-level film — a bold, non-reflective matte black finish with solid heat rejection at a lower price point. A clean factory look that won't fade or go purple." },
    ice: { name: 'ICE — Nano-Ceramic', desc: "Our top-of-the-line film — built for maximum heat rejection and optical clarity. Up to 95% infrared heat rejection, 65% total solar energy rejection, and 99% UV protection, in a rich factory-charcoal color that won't fade." }
  };

  var categoryData = {
    residential: {
      label: 'Residential',
      intro: "Keep the sun out, your energy bills down, and your furniture from fading — without losing natural light.",
      items: [
        { icon: '🪟', name: 'Neutral Window Film', desc: 'Cuts harsh glare and blocks heat before it enters your home, while protecting furniture and floors from UV fading.' },
        { icon: '🕶️', name: 'One-Way Privacy Film', desc: 'Mirrored by day for total privacy in bedrooms and living rooms, without pulling the blinds.' },
        { icon: '🔥', name: 'Solar Film', desc: 'Lowers indoor temperatures and cooling costs while reducing glare on hot days.' },
        { icon: '🛡️', name: 'Security Film', desc: 'Holds glass together on impact, making forced entry far more difficult at ground-floor windows.' },
        { icon: '❄️', name: 'Frost & Decorative Film', desc: 'Privacy for bathrooms, home offices, and glass doors, with custom patterns or your own design.' },
        { icon: '🎨', name: 'Gradient & Color Film', desc: 'Custom gradients and transparent colors for accent glass, interior doors, and statement windows.' }
      ]
    },
    commercial: {
      label: 'Commercial',
      intro: "From break-in deterrence to privacy glass for offices, built for buildings that see daily traffic.",
      items: [
        { icon: '🪟', name: 'Neutral Window Film', desc: 'Cuts glare and heat for employees and customers while protecting interior finishes from UV fading.' },
        { icon: '🕶️', name: 'One-Way Window Film', desc: 'Mirrored storefront privacy by day, without sacrificing your view out.' },
        { icon: '🔥', name: 'Solar Film', desc: 'Lowers cooling costs and hot spots across large glass storefronts and office windows.' },
        { icon: '🛡️', name: 'Security Film', desc: 'Engineered to hold glass firmly on impact, deterring break-ins and reducing shatter risk from storms.' },
        { icon: '⚫', name: 'Anti-Graffiti Film', desc: 'A sacrificial layer that protects glass from vandalism, scratching, and acid etching — wipe clean or replace instead of re-glazing.' },
        { icon: '❄️', name: 'Frost Films', desc: 'Sleek privacy for conference rooms and offices, with custom logos or patterns available.' },
        { icon: '◽', name: 'Etched Glass Patterns', desc: 'The look of etched glass at a fraction of the cost, with corporate branding and logos available.' },
        { icon: '➖', name: 'Borders & Banding', desc: 'Horizontal or vertical banding that defines spaces and makes glass doors visible to prevent collisions.' }
      ]
    },
    auto: {
      label: 'Auto',
      intro: "Pick your shade below, then compare our two flagship auto films.",
      items: [
        { icon: '👁️', name: 'VIVICLEAR Glare Reduction', desc: 'Polarized film that targets the 580nm light most responsible for eye strain, for sharper contrast and relaxed vision.' },
        { icon: '🚨', name: 'Headlight / Taillight Tinting', desc: 'Light, medium, or dark smoke to sharpen your car’s look.' },
        { icon: '🧽', name: 'Tint Removal', desc: 'Clean, residue-free removal of old or bubbling film, without damaging glass or defroster lines.' }
      ]
    },
    marine: {
      label: 'Marine',
      intro: "Marine-grade film built to handle sun, spray, and salt without breaking down.",
      items: [
        { icon: '🔥', name: 'Marine UV & Heat Window Film', desc: 'Cuts heat and blocks 99% of UV rays across helm, cabin, and cuddy windows, keeping the interior cooler and protected.' },
        { icon: '🛡️', name: 'Marine-Grade Security Film', desc: 'Saltwater and UV-resistant film that holds glass together on impact, built for life on the water.' },
        { icon: '👁️', name: 'Anti-Glare Helm Film', desc: 'Polarized glare reduction for clearer sightlines at the helm in direct sun.' },
        { icon: '🕶️', name: 'Cabin Privacy Film', desc: 'Frosted or one-way film for cabin and head windows, for privacy at the dock or anchor.' },
        { icon: '⚓', name: 'Hull & Console Protection Film', desc: 'Clear protective film that shields gelcoat and console surfaces from scuffs, spray, and sun.' }
      ]
    }
  };

  var quizCategoryByWhere = { car: 'auto', boat: 'marine', home: 'residential', business: 'commercial' };
  var quizFilmByPriority = { heat: 'ice', privacy: 'ice', security: 'ice', looks: 'nitro' };

  var recommendations = {
    car: {
      heat: { name: 'ICE Nano-Ceramic Film', desc: 'Up to 95% infrared heat rejection and 99% UV protection, in a color-stable charcoal finish that won’t fade.', why: 'You picked heat & UV — ceramic film rejects the most infrared of anything we install, without the signal interference older dyed films can cause.' },
      privacy: { name: '20% or 5% Window Tint', desc: 'A dark, legal shade for rear windows that keeps your cabin private without going full limo.', why: 'You picked privacy — a darker VLT on the rear glass is the most direct way to keep eyes out, and we\'ll keep the front doors at a compliant shade.' },
      security: { name: 'ICE Nano-Ceramic Film', desc: 'Beyond heat and UV protection, ceramic film adds shatter resistance that helps hold glass together on impact.', why: 'You picked impact & security — the ceramic layer helps hold glass together if a window breaks, on top of its heat and UV performance.' },
      looks: { name: 'NITRO Carbon Film', desc: 'A deep, rich, non-reflective finish that won’t fade — the cleanest factory look we install.', why: 'You picked looks — carbon film gives the deepest, most non-reflective black with zero purple fade down the road.' }
    },
    boat: {
      heat: { name: 'Marine UV & Heat Window Film', desc: 'Cuts heat and blocks 99% of UV rays across your helm, cabin, and cuddy windows.', why: 'You picked heat & UV — this film is built for a full season of direct sun on the water without yellowing.' },
      privacy: { name: 'Cabin Privacy Film', desc: 'Frosted or one-way film for cabin and head windows, for privacy at the dock or anchor.', why: 'You picked privacy — frosted or one-way film covers cabin and head windows without blocking all the light.' },
      security: { name: 'Marine-Grade Security Film', desc: 'Saltwater and UV-resistant film built to hold glass together on impact, for life on the water.', why: 'You picked impact & security — this grade is built specifically to survive saltwater and UV while still holding glass together.' },
      looks: { name: 'Hull & Console Protection Film', desc: 'Clear protective film that keeps gelcoat and console surfaces looking new.', why: 'You picked looks — clear protection film keeps your gelcoat and console from scuffing without changing the appearance at all.' }
    },
    home: {
      heat: { name: 'Solar Film', desc: 'Lowers indoor temperatures and cooling costs while cutting glare on hot days.', why: 'You picked heat & UV — solar film is the most direct fix for a hot, sun-facing room.' },
      privacy: { name: 'One-Way Privacy Film', desc: 'Mirrored by day for total privacy in bedrooms and living rooms, without pulling the blinds.', why: 'You picked privacy — one-way film keeps your view out while blocking the view in, all day, no blinds needed.' },
      security: { name: 'Security Film', desc: 'Holds glass together on impact, making forced entry far more difficult at ground-floor windows.', why: 'You picked impact & security — this film is rated specifically to resist forced entry at ground-floor glass.' },
      looks: { name: 'Gradient & Color Film', desc: 'Custom gradients and transparent colors for accent glass, interior doors, and statement windows.', why: 'You picked looks — gradient and color film turns plain glass into a design feature.' }
    },
    business: {
      heat: { name: 'Solar Film', desc: 'Lowers cooling costs and hot spots across large glass storefronts and office windows.', why: 'You picked heat & UV — solar film is the fastest way to cut cooling costs on a glass-heavy storefront.' },
      privacy: { name: 'One-Way Window Film', desc: 'Mirrored storefront privacy by day, without sacrificing your view out.', why: 'You picked privacy — mirrored film keeps customers from seeing in without blocking your staff\'s view out.' },
      security: { name: 'Security Film', desc: 'Engineered to hold glass firmly on impact, deterring break-ins and reducing shatter risk from storms.', why: 'You picked impact & security — this film is engineered to deter break-ins and reduce shatter risk from storms alike.' },
      looks: { name: 'Etched Glass Patterns', desc: 'The look of etched glass at a fraction of the cost, with corporate branding and logos available.', why: 'You picked looks — etched patterns give a premium, branded look at a fraction of real etched-glass cost.' }
    }
  };

  var galleryData = [
    { src: 'images/auto-corvette-front.jpg', alt: 'Chevrolet Corvette with full window tint, front view in shop', tag: 'Auto · Carbon' },
    { src: 'images/auto-corvette-rear.jpg', alt: 'Chevrolet Corvette with tinted rear glass', tag: 'Auto · Carbon' },
    { src: 'images/auto-bmw-convertible.jpg', alt: 'White BMW 4 Series convertible with tinted windows', tag: 'Auto · Ceramic' },
    { src: 'images/auto-audi-r8.jpg', alt: 'White Audi R8 with tinted windows', tag: 'Auto · Carbon' },
    { src: 'images/fleet-gmc-hd.jpg', alt: 'Silver GMC HD pickup truck with tinted windows', tag: 'Auto · Fleet' },
    { src: 'images/auto-ford-raptor.jpg', alt: 'Black Ford Raptor pickup truck with tinted windows', tag: 'Auto · Carbon' },
    { src: 'images/auto-mercedes-eclass.jpg', alt: 'Silver Mercedes-Benz E-Class sedan with tinted windows', tag: 'Auto · Ceramic' },
    { src: 'images/auto-mercedes-gle.jpg', alt: 'Silver Mercedes-Benz GLE SUV with tinted windows', tag: 'Auto · Ceramic' },
    { src: 'images/auto-bmw-coupe-white.jpg', alt: 'White BMW 4 Series coupe with tinted windows', tag: 'Auto · Ceramic' },
    { src: 'images/auto-bmw-coupe-grey.jpg', alt: 'Grey BMW 4 Series coupe with tinted windows', tag: 'Auto · Ceramic' },
    { src: 'images/auto-mercedes-sl.jpg', alt: 'White Mercedes-Benz SL with tinted windows', tag: 'Auto · Ceramic' },
    { src: 'images/commercial-semi-truck.jpg', alt: 'Semi truck with tinted cab windows', tag: 'Commercial · Fleet' },
    { src: 'images/auto-ram-1500.jpg', alt: 'Black RAM 1500 pickup truck with tinted windows', tag: 'Auto · Carbon' },
    { src: 'images/auto-dodge-challenger.jpg', alt: 'White Dodge Challenger with tinted windows', tag: 'Auto · Carbon' },
    { src: 'images/commercial-dump-truck.jpg', alt: 'Dump truck with tinted cab windows', tag: 'Commercial · Fleet' }
  ];

  var quizWhereLabels = { car: 'My Car', boat: 'My Boat', home: 'My Home', business: 'My Business' };

  /* ---------------------------------------------------------------- */
  /* HELPERS                                                            */
  /* ---------------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }
  function svgChevron(el, open) { if (el) el.style.transform = 'rotate(' + (open ? 180 : 0) + 'deg)'; }

  /* ---------------------------------------------------------------- */
  /* MOBILE MENU                                                        */
  /* ---------------------------------------------------------------- */
  window.toggleMobileMenu = function () {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    renderMobileMenu();
  };
  window.closeMobileMenu = function () {
    if (!state.mobileMenuOpen) return;
    state.mobileMenuOpen = false;
    renderMobileMenu();
  };
  function renderMobileMenu() {
    var btn = $('hamburgerBtn');
    var panel = $('mobileNavPanel');
    if (state.mobileMenuOpen) {
      btn.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = '340px';
      panel.style.opacity = '1';
      panel.setAttribute('aria-hidden', 'false');
    } else {
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      panel.style.maxHeight = '0px';
      panel.style.opacity = '0';
      panel.setAttribute('aria-hidden', 'true');
    }
  }

  /* ---------------------------------------------------------------- */
  /* SCROLL SPY + SCROLL PROGRESS + BACK TO TOP                        */
  /* ---------------------------------------------------------------- */
  var sectionIds = ['explorer', 'contact'];
  var scrollTicking = false;

  function computeScrollProgress() {
    scrollTicking = false;
    var h = document.documentElement;
    var scrollTop = h.scrollTop || document.body.scrollTop;
    var max = (h.scrollHeight || document.body.scrollHeight) - h.clientHeight;
    var pct = max > 0 ? Math.min(100, Math.max(0, (scrollTop / max) * 100)) : 0;

    var current = null;
    var bestTop = -Infinity;
    var navOffset = 130;
    for (var i = 0; i < sectionIds.length; i++) {
      var el = document.getElementById(sectionIds[i]);
      if (!el) continue;
      var top = el.getBoundingClientRect().top;
      if (top <= navOffset && top > bestTop) {
        bestTop = top;
        current = sectionIds[i];
      }
    }

    $('scrollProgressFill').style.width = pct + '%';

    var backBtn = $('backToTopBtn');
    if (pct > 5) {
      backBtn.style.opacity = '1';
      backBtn.style.pointerEvents = 'auto';
    } else {
      backBtn.style.opacity = '0';
      backBtn.style.pointerEvents = 'none';
    }

    if (current !== state.activeSection) {
      state.activeSection = current;
      updateNavActive();
    }
  }

  function handleScrollProgress() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(computeScrollProgress);
  }

  function updateNavActive() {
    var links = document.querySelectorAll('[data-cat-link]');
    links.forEach(function (a) {
      var cat = a.getAttribute('data-cat-link');
      var active = state.activeSection === 'explorer' && state.activeCategory === cat;
      a.classList.toggle('active', active);
    });
    var contactLinks = document.querySelectorAll('[data-contact-link]');
    contactLinks.forEach(function (a) {
      a.classList.toggle('active', state.activeSection === 'contact');
    });
  }

  window.scrollToTop = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ---------------------------------------------------------------- */
  /* STAT COUNT-UP                                                      */
  /* ---------------------------------------------------------------- */
  var statTriggered = false;
  function runStatCountUp() {
    var duration = 1300;
    var start = performance.now();
    var targets = { uv: 99, ir: 95, solar: 65, surfaces: 4 };
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var ease = 1 - Math.pow(1 - t, 3);
      Object.keys(targets).forEach(function (key) {
        var el = document.querySelector('[data-stat-value="' + key + '"]');
        if (el) el.textContent = Math.round(targets[key] * ease);
      });
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initStatObserver() {
    var statEl = $('stat-strip');
    if (statEl && typeof IntersectionObserver !== 'undefined') {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !statTriggered) {
            statTriggered = true;
            runStatCountUp();
            observer.disconnect();
          }
        });
      }, { threshold: 0.35 });
      observer.observe(statEl);
    } else {
      runStatCountUp();
    }
  }

  window.toggleStatInfo = function (key) {
    state.statInfoOpen = state.statInfoOpen === key ? null : key;
    ['uv', 'ir', 'solar', 'surfaces'].forEach(function (k) {
      var open = state.statInfoOpen === k;
      var detail = document.querySelector('[data-stat-detail="' + k + '"]');
      if (detail) {
        detail.style.maxHeight = open ? '90px' : '0px';
        detail.style.opacity = open ? '1' : '0';
      }
    });
  };

  /* ---------------------------------------------------------------- */
  /* BENEFITS ACCORDION                                                 */
  /* ---------------------------------------------------------------- */
  window.toggleBenefit = function (key) {
    state.benefitOpen[key] = !state.benefitOpen[key];
    var row = document.querySelector('[data-benefit="' + key + '"]');
    if (!row) return;
    var open = !!state.benefitOpen[key];
    var chevron = row.querySelector('[data-chevron]');
    var detail = row.querySelector('[data-detail]');
    svgChevron(chevron, open);
    if (detail) {
      detail.style.maxHeight = open ? '140px' : '0px';
      detail.style.opacity = open ? '1' : '0';
    }
  };

  /* ---------------------------------------------------------------- */
  /* FAQ ACCORDION                                                      */
  /* ---------------------------------------------------------------- */
  window.toggleFaq = function (key) {
    state.faqOpen[key] = !state.faqOpen[key];
    var row = document.querySelector('[data-faq="' + key + '"]');
    if (!row) return;
    var open = !!state.faqOpen[key];
    var chevron = row.querySelector('[data-chevron]');
    var detail = row.querySelector('[data-detail]');
    svgChevron(chevron, open);
    if (detail) {
      detail.style.maxHeight = open ? '220px' : '0px';
      detail.style.opacity = open ? '1' : '0';
    }
  };

  /* ---------------------------------------------------------------- */
  /* VLT SWATCHES + PREVIEW                                             */
  /* ---------------------------------------------------------------- */
  function renderVltSwatches() {
    var container = $('vltSwatches');
    if (!container) return;
    container.innerHTML = '';
    vltData.forEach(function (v) {
      var sel = v.id === state.selectedVlt;
      var lightness = Math.round(10 + (v.vlt / 100) * 55);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vlt-swatch';
      btn.style.borderColor = sel ? ACCENT : 'rgba(255,255,255,0.18)';
      btn.style.boxShadow = sel ? '0 0 0 3px rgba(227,19,28,0.35)' : 'none';
      btn.style.background = 'hsl(0,0%,' + lightness + '%)';
      btn.style.color = v.vlt > 45 ? '#111' : '#fff';
      btn.textContent = v.label;
      btn.addEventListener('click', function () { pickVlt(v.id); });
      container.appendChild(btn);
    });
  }

  function pickVlt(id) {
    state.selectedVlt = id;
    renderVltSwatches();
    renderVltPreview();
  }

  function renderVltPreview() {
    var entry = vltData.filter(function (v) { return v.id === state.selectedVlt; })[0] || vltData[3];
    $('selectedVltDesc').textContent = entry.desc;
    var overlayOpacity = Math.round((0.94 - (entry.vlt / 100) * 0.85) * 100) / 100;
    $('vltPreviewOverlay').style.opacity = overlayOpacity;
    var label = (entry.label === 'Clear' || entry.label === 'Limo') ? entry.label : entry.label + ' VLT';
    $('vltPreviewLabel').textContent = label;
  }

  /* ---------------------------------------------------------------- */
  /* NITRO / ICE FILM TOGGLE                                            */
  /* ---------------------------------------------------------------- */
  function renderFilmToggle() {
    var container = $('filmToggle');
    if (!container) return;
    container.innerHTML = '';
    Object.keys(filmData).forEach(function (id) {
      var active = id === state.autoFilm;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'svc-tab';
      btn.style.borderBottomColor = active ? ACCENT : 'transparent';
      btn.style.color = active ? '#ffffff' : '#9A9A9A';
      btn.textContent = filmData[id].name.split(' — ')[0];
      btn.addEventListener('click', function () { pickFilm(id); });
      container.appendChild(btn);
    });
    $('filmDetailName').textContent = filmData[state.autoFilm].name;
    $('filmDetailDesc').textContent = filmData[state.autoFilm].desc;
  }

  function pickFilm(id) {
    state.autoFilm = id;
    renderFilmToggle();
  }

  function renderVehicleTypes() {
    var grid = $('vehicleTypeGrid');
    if (!grid) return;
    grid.innerHTML = '';
    vehicleTypes.forEach(function (vt) {
      var chip = document.createElement('div');
      chip.className = 'vehicle-type-chip';
      chip.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17h14l-1.5-6.5a2 2 0 0 0-1.9-1.5H8.4a2 2 0 0 0-1.9 1.5L5 17Zm2 0v2m10-2v2M5 17H3m18 0h-2M7 10h10"/></svg><span></span>';
      chip.querySelector('span').textContent = vt;
      grid.appendChild(chip);
    });
  }

  /* ---------------------------------------------------------------- */
  /* CATEGORY EXPLORER                                                  */
  /* ---------------------------------------------------------------- */
  window.pickCategory = function (id) {
    if (id === state.activeCategory) return;
    var panel = $('categoryPanel');
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(10px)';
    setTimeout(function () {
      state.activeCategory = id;
      state.selectedItem = null;
      renderCategory();
      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 170);
  };

  window.goToCategory = function (id) {
    if (id !== state.activeCategory) {
      window.pickCategory(id);
    }
    if (state.mobileMenuOpen) window.closeMobileMenu();
    var el = document.getElementById('explorer');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function renderCategory() {
    ['residential', 'commercial', 'auto', 'marine'].forEach(function (id) {
      var tile = document.querySelector('[data-tile="' + id + '"]');
      if (!tile) return;
      var active = id === state.activeCategory;
      tile.style.borderColor = active ? ACCENT : 'rgba(255,255,255,0.08)';
      tile.style.boxShadow = active ? '0 0 0 2px rgba(227,19,28,0.4),0 16px 32px -18px rgba(227,19,28,0.5)' : 'none';
      var check = tile.querySelector('[data-check]');
      if (check) {
        check.style.opacity = active ? '1' : '0';
        check.style.transform = active ? 'scale(1)' : 'scale(0.4)';
      }
      var icon = tile.querySelector('[data-icon]');
      if (icon) {
        icon.style.color = active ? ACCENT : '#C9C9C9';
        icon.style.borderColor = active ? ACCENT : 'rgba(255,255,255,0.2)';
      }
    });

    var cat = categoryData[state.activeCategory];
    $('activeCategoryLabel').textContent = cat.label;
    $('activeCategoryIntro').textContent = cat.intro;

    var isAuto = state.activeCategory === 'auto';
    $('autoExtra').style.display = isAuto ? 'block' : 'none';
    if (isAuto) {
      renderVltSwatches();
      renderVltPreview();
      renderFilmToggle();
      renderVehicleTypes();
    }

    var grid = $('categoryItemsGrid');
    grid.innerHTML = '';
    cat.items.forEach(function (it) {
      var selected = state.selectedItem === it.name;
      var card = document.createElement('div');
      card.className = 'card item-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.style.padding = '28px';
      card.style.textAlign = 'left';
      card.style.width = '100%';
      card.style.boxSizing = 'border-box';
      card.style.cursor = 'pointer';
      card.style.position = 'relative';
      card.style.overflow = 'hidden';
      card.style.borderColor = selected ? ACCENT : 'rgba(255,255,255,0.08)';
      card.innerHTML =
        '<div class="cat-check" style="opacity:' + (selected ? 1 : 0) + ';transform:scale(' + (selected ? 1 : 0.4) + ')" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div>' +
        '<div style="font-size:20px;line-height:1;margin-bottom:10px;filter:grayscale(0.25) brightness(1.1) drop-shadow(0 0 6px rgba(227,19,28,0.35))" aria-hidden="true"></div>' +
        '<h3 style="margin:0 0 10px 0;font-size:16px;color:#fff;font-weight:700;padding-right:24px"></h3>' +
        '<p style="margin:0;font-size:14px;line-height:1.6;color:#9A9A9A;overflow-wrap:break-word;word-break:break-word"></p>' +
        '<div style="overflow:hidden;max-height:' + (selected ? '44px' : '0px') + ';opacity:' + (selected ? 1 : 0) + ';transition:max-height 0.3s ease,opacity 0.25s ease">' +
        '<a href="#contact" class="btn btn-outline" style="margin-top:14px;padding:8px 16px;font-size:12px">Request This →</a></div>';
      card.querySelector('h3').textContent = it.name;
      card.querySelector('p').textContent = it.desc;
      if (it.icon) { card.querySelector('div[aria-hidden="true"]:nth-of-type(2)').textContent = it.icon; }
      var pick = function () {
        state.selectedItem = state.selectedItem === it.name ? null : it.name;
        renderCategory();
      };
      card.addEventListener('click', pick);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
      grid.appendChild(card);
    });

    updateNavActive();
  }

  /* ---------------------------------------------------------------- */
  /* GALLERY + LIGHTBOX                                                 */
  /* ---------------------------------------------------------------- */
  function renderGallery() {
    var grid = $('galleryGrid');
    grid.innerHTML = '';
    galleryData.forEach(function (item, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-thumb';
      btn.setAttribute('aria-label', 'View photo: ' + item.tag);
      btn.innerHTML = '<img src="' + item.src + '" alt="' + item.alt.replace(/"/g, '&quot;') + '" loading="lazy"><span class="gallery-tag"></span>';
      btn.querySelector('.gallery-tag').textContent = item.tag;
      btn.addEventListener('click', function () { openLightbox(i); });
      grid.appendChild(btn);
    });
  }

  function openLightbox(i) {
    state.lightboxIndex = i;
    renderLightbox();
  }
  window.closeLightbox = function () {
    state.lightboxIndex = null;
    renderLightbox();
  };
  window.nextLightbox = function () {
    if (state.lightboxIndex === null) return;
    state.lightboxIndex = (state.lightboxIndex + 1) % galleryData.length;
    renderLightbox();
  };
  window.prevLightbox = function () {
    if (state.lightboxIndex === null) return;
    state.lightboxIndex = (state.lightboxIndex - 1 + galleryData.length) % galleryData.length;
    renderLightbox();
  };

  function renderLightbox() {
    var open = state.lightboxIndex !== null;
    var overlay = $('lightboxOverlay');
    var box = $('lightbox');
    overlay.style.opacity = open ? '1' : '0';
    overlay.style.pointerEvents = open ? 'auto' : 'none';
    box.style.opacity = open ? '1' : '0';
    box.style.pointerEvents = open ? 'auto' : 'none';
    box.style.transform = open ? 'translate(-50%,-50%) scale(1)' : 'translate(-50%,-50%) scale(0.96)';
    if (open) {
      var shot = galleryData[state.lightboxIndex];
      $('lightboxImg').src = shot.src;
      $('lightboxImg').alt = shot.alt;
      $('lightboxCaption').textContent = shot.alt + ' · ' + (state.lightboxIndex + 1) + ' / ' + galleryData.length;
    }
  }

  document.addEventListener('keydown', function (e) {
    if (state.lightboxIndex === null) return;
    if (e.key === 'Escape') window.closeLightbox();
    else if (e.key === 'ArrowRight') window.nextLightbox();
    else if (e.key === 'ArrowLeft') window.prevLightbox();
  });

  /* ---------------------------------------------------------------- */
  /* QUOTE DRAWER                                                       */
  /* ---------------------------------------------------------------- */
  window.toggleQuoteDrawer = function () {
    state.quoteDrawerOpen = !state.quoteDrawerOpen;
    var drawer = $('quoteDrawer');
    var overlay = $('drawerOverlay');
    drawer.style.transform = state.quoteDrawerOpen ? 'translateX(0)' : 'translateX(100%)';
    overlay.style.opacity = state.quoteDrawerOpen ? '1' : '0';
    overlay.style.pointerEvents = state.quoteDrawerOpen ? 'auto' : 'none';
  };

  /* ---------------------------------------------------------------- */
  /* FORM SUBMIT (client-side only, no backend)                        */
  /* ---------------------------------------------------------------- */
  function submitToWeb3Forms(form, onSuccess, onError) {
    var data = new FormData(form);
    var btn = form.querySelector('button[type="submit"]');
    var originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending…';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json.success) {
          onSuccess();
        } else {
          btn.disabled = false;
          btn.textContent = originalText;
          onError();
        }
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = originalText;
        onError();
      });
  }

  function initForms() {
    var quoteForm = $('quoteForm');
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      submitToWeb3Forms(
        quoteForm,
        function () {
          state.submitted = true;
          $('quoteFormSubmit').textContent = "Sent — We'll Reach Out Shortly";
        },
        function () {
          $('quoteFormSubmit').textContent = "Couldn't send — please call or text us";
        }
      );
    });

    var drawerForm = $('drawerForm');
    drawerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      submitToWeb3Forms(
        drawerForm,
        function () {
          state.drawerSubmitted = true;
          drawerForm.style.display = 'none';
          $('drawerConfirmed').style.display = 'block';
        },
        function () {
          $('drawerFormSubmit').textContent = "Couldn't send — please call or text us";
        }
      );
    });
  }

  /* ---------------------------------------------------------------- */
  /* FILM FINDER QUIZ                                                   */
  /* ---------------------------------------------------------------- */
  window.pickQuizWhere = function (id) {
    state.quizWhere = id;
    state.quizStep = 1;
    renderQuiz();
  };
  window.pickQuizPriority = function (id) {
    state.quizPriority = id;
    state.quizStep = 2;
    renderQuiz();
  };
  window.quizBack = function () {
    state.quizStep = 0;
    state.quizWhere = null;
    renderQuiz();
  };
  window.quizReset = function () {
    state.quizStep = 0;
    state.quizWhere = null;
    state.quizPriority = null;
    renderQuiz();
  };

  function renderQuiz() {
    $('quizStep0').style.display = state.quizStep === 0 ? 'block' : 'none';
    $('quizStep1').style.display = state.quizStep === 1 ? 'block' : 'none';
    $('quizStep2').style.display = state.quizStep === 2 ? 'block' : 'none';

    $('quizNode0').setAttribute('data-active', state.quizStep === 0 ? 'true' : 'false');
    $('quizNode1').setAttribute('data-active', state.quizStep === 1 ? 'true' : 'false');
    $('quizNode2').setAttribute('data-active', state.quizStep === 2 ? 'true' : 'false');
    $('quizNode0').setAttribute('data-done', state.quizStep > 0 ? 'true' : 'false');
    $('quizNode1').setAttribute('data-done', state.quizStep > 1 ? 'true' : 'false');
    $('quizFill1').style.width = state.quizStep >= 1 ? '100%' : '0%';
    $('quizFill2').style.width = state.quizStep >= 2 ? '100%' : '0%';

    if (state.quizStep === 2 && state.quizWhere && state.quizPriority) {
      var rec = recommendations[state.quizWhere][state.quizPriority];
      var category = quizCategoryByWhere[state.quizWhere];
      var film = quizFilmByPriority[state.quizPriority];
      $('quizResultName').textContent = rec.name;
      $('quizResultDesc').textContent = rec.desc;
      $('quizResultWhy').textContent = rec.why;
      $('quizResultCategory').textContent = categoryData[category].label;
      var goTo = $('quizResultGoTo');
      goTo.onclick = function (e) {
        e.preventDefault();
        window.goToCategory(category);
        if (category === 'auto') pickFilm(film);
      };
    }
  }

  /* ---------------------------------------------------------------- */
  /* CURSOR TRAIL FX (desktop only)                                     */
  /* ---------------------------------------------------------------- */
  function initCursorFx() {
    var supportsHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!supportsHover) return;

    var dot = $('cursorDot');
    var ring = $('cursorRing');
    var glow = $('cursorGlow');
    var t1 = $('cursorTrail1');
    var t2 = $('cursorTrail2');
    var t3 = $('cursorTrail3');
    var visible = false;

    function setPos(el, x, y, extra) {
      el.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)' + (extra || '');
    }

    document.addEventListener('mousemove', function (e) {
      if (!visible) {
        visible = true;
        [dot, ring, glow, t1, t2, t3].forEach(function (el) { el.style.opacity = el === glow ? '0.2' : (el === ring ? '0.7' : '1'); });
      }
      var x = e.clientX, y = e.clientY;
      var hovering = !!(e.target && e.target.closest && e.target.closest('a, button, input, textarea, select, label'));
      setPos(dot, x, y);
      setPos(ring, x, y, ' scale(' + (hovering ? 1.8 : 1) + ')');
      setPos(glow, x, y);
      setTimeout(function () { setPos(t1, x, y); }, 20);
      setTimeout(function () { setPos(t2, x, y); }, 60);
      setTimeout(function () { setPos(t3, x, y); }, 120);
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      visible = false;
      [dot, ring, glow, t1, t2, t3].forEach(function (el) { el.style.opacity = '0'; });
    });
  }

  /* ---------------------------------------------------------------- */
  /* INIT                                                               */
  /* ---------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    renderMobileMenu();
    renderCategory();
    renderGallery();
    renderLightbox();
    renderQuiz();
    initForms();
    initStatObserver();
    initCursorFx();

    window.addEventListener('scroll', handleScrollProgress, { passive: true });
    computeScrollProgress();
  });
})();
