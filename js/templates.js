/* ═══════════════════════════════════════════════════
   WEBCRAFT STUDIO — templates.js
   Générateurs de templates HTML complets
   Chaque template est une fonction pure qui retourne
   un document HTML autonome avec CSS intégré.
═══════════════════════════════════════════════════ */

'use strict';

/**
 * CATALOGUE DES TEMPLATES
 * Méta-données utilisées par l'UI pour le rendu des cartes
 */
const TEMPLATES_CATALOG = [
  {
    id: 'restaurant',
    name: 'Restaurant',
    emoji: '🍽️',
    color: '#e11d48',
    colorEnd: '#f97316',
    sections: ['Hero', 'À propos', 'Menu', 'Galerie', 'Contact'],
    desc: 'Gastronomie & restauration'
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    emoji: '🎨',
    color: '#6366f1',
    colorEnd: '#8b5cf6',
    sections: ['Hero', 'Présentation', 'Compétences', 'Projets', 'Contact'],
    desc: 'Créatif & professionnel'
  },
  {
    id: 'agence',
    name: 'Agence Web',
    emoji: '🚀',
    color: '#0ea5e9',
    colorEnd: '#6366f1',
    sections: ['Hero', 'Services', 'Réalisations', 'Témoignages', 'Contact'],
    desc: 'Digital & marketing'
  },
  {
    id: 'hotel',
    name: 'Hôtel',
    emoji: '🏨',
    color: '#b45309',
    colorEnd: '#d97706',
    sections: ['Hero', 'Chambres', 'Services', 'Galerie', 'Réservation'],
    desc: 'Hospitalité & luxe'
  },
  {
    id: 'startup',
    name: 'Startup',
    emoji: '⚡',
    color: '#10b981',
    colorEnd: '#06b6d4',
    sections: ['Hero', 'Fonctionnalités', 'Statistiques', 'Témoignages', 'Contact'],
    desc: 'SaaS & technologie'
  }
];

/* ═══════════════════════════════════════════════════
   GÉNÉRATEUR CSS COMMUN
   Base de styles partagée par tous les templates
═══════════════════════════════════════════════════ */
function generateBaseCSS(config) {
  const {
    primaryColor, secondaryColor, accentColor,
    fontFamily, fontSize, borderRadius, buttonStyle,
    animations, hoverEffects
  } = config;

  const btnCSS = {
    filled: `background: var(--primary); color: white; border: 2px solid var(--primary);`,
    outline: `background: transparent; color: var(--primary); border: 2px solid var(--primary);`,
    pill: `background: var(--primary); color: white; border: 2px solid var(--primary); border-radius: 999px;`
  }[buttonStyle] || `background: var(--primary); color: white; border: 2px solid var(--primary);`;

  const btnHoverCSS = {
    filled: `background: var(--secondary); border-color: var(--secondary);`,
    outline: `background: var(--primary); color: white;`,
    pill: `background: var(--secondary); border-color: var(--secondary);`
  }[buttonStyle] || `background: var(--secondary);`;

  return `
    /* ── VARIABLES ── */
    :root {
      --primary: ${primaryColor};
      --secondary: ${secondaryColor};
      --accent: ${accentColor};
      --radius: ${borderRadius}px;
      --font: '${fontFamily}', system-ui, sans-serif;
      --font-size: ${fontSize}px;
    }

    /* ── RESET ── */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-size: var(--font-size); }
    body { font-family: var(--font); color: #1e293b; background: #fff; line-height: 1.6; overflow-x: hidden; }
    img { display: block; max-width: 100%; }
    a { color: inherit; text-decoration: none; }

    /* ── NAVIGATION ── */
    nav {
      position: fixed; top: 0; left: 0; right: 0;
      background: rgba(255,255,255,.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(0,0,0,.06);
      z-index: 100;
      padding: 0 5%;
      height: 68px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      transition: box-shadow .3s;
    }
    nav.scrolled { box-shadow: 0 4px 20px rgba(0,0,0,.08); }
    .nav__logo {
      font-size: 1.25rem;
      font-weight: 800;
      color: var(--primary);
      letter-spacing: -.02em;
    }
    .nav__links { display: flex; gap: 2rem; list-style: none; }
    .nav__links a {
      font-size: .9rem;
      font-weight: 500;
      color: #475569;
      transition: color .2s;
      position: relative;
    }
    .nav__links a::after {
      content: ''; position: absolute; bottom: -4px; left: 0; right: 0;
      height: 2px; background: var(--primary);
      transform: scaleX(0); transition: transform .2s;
    }
    .nav__links a:hover { color: var(--primary); }
    .nav__links a:hover::after { transform: scaleX(1); }
    .nav__cta { ${btnCSS} padding: .55rem 1.25rem; border-radius: var(--radius); font-weight: 600; font-size: .9rem; cursor: pointer; transition: all .2s; }
    .nav__cta:hover { ${btnHoverCSS} transform: translateY(-1px); }

    /* ── SECTIONS BASE ── */
    section { padding: 100px 5%; position: relative; }
    section:first-of-type { padding-top: 140px; }

    .section-label {
      display: inline-block;
      font-size: .75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: .1em;
      color: var(--primary);
      background: rgba(var(--primary-rgb, 99,102,241), .1);
      padding: .3rem .75rem;
      border-radius: 999px;
      margin-bottom: 1rem;
    }

    h2 {
      font-size: clamp(1.8rem, 4vw, 2.8rem);
      font-weight: 800;
      color: #0f172a;
      line-height: 1.2;
      letter-spacing: -.03em;
      margin-bottom: 1rem;
    }

    .section-sub {
      font-size: 1.05rem;
      color: #64748b;
      max-width: 560px;
      line-height: 1.7;
    }

    .section-header { text-align: center; margin-bottom: 3.5rem; }
    .section-header .section-sub { margin: .75rem auto 0; }

    /* ── BUTTONS ── */
    .btn {
      display: inline-flex; align-items: center; gap: .5rem;
      ${btnCSS}
      padding: .75rem 1.75rem;
      border-radius: ${buttonStyle === 'pill' ? '999px' : 'var(--radius)'};
      font-weight: 700;
      font-size: .95rem;
      cursor: pointer;
      transition: all .25s;
      letter-spacing: .01em;
    }
    .btn:hover { ${btnHoverCSS} transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,.15); }
    .btn:active { transform: translateY(0); }
    .btn-outline {
      background: transparent;
      color: var(--primary);
      border: 2px solid var(--primary);
      padding: .75rem 1.75rem;
      border-radius: ${buttonStyle === 'pill' ? '999px' : 'var(--radius)'};
      font-weight: 700;
      font-size: .95rem;
      cursor: pointer;
      transition: all .25s;
      display: inline-flex; align-items: center; gap: .5rem;
    }
    .btn-outline:hover { background: var(--primary); color: white; transform: translateY(-2px); }

    /* ── CARDS ── */
    .card {
      background: #fff;
      border: 1px solid #f1f5f9;
      border-radius: calc(var(--radius) * 1.5);
      padding: 2rem;
      transition: all .3s;
      box-shadow: 0 1px 4px rgba(0,0,0,.05);
    }
    .card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,.1); border-color: var(--primary); }

    /* ── GRID ── */
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
    .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 2rem; align-items: center; }

    /* ── FOOTER ── */
    footer {
      background: #0f172a;
      color: #94a3b8;
      padding: 3rem 5% 2rem;
    }
    .footer__top { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 2rem; margin-bottom: 2.5rem; }
    .footer__brand { font-size: 1.2rem; font-weight: 800; color: white; }
    .footer__tagline { font-size: .85rem; margin-top: .5rem; color: #475569; }
    .footer__links { display: flex; gap: 2rem; flex-wrap: wrap; }
    .footer__links a { font-size: .9rem; transition: color .2s; }
    .footer__links a:hover { color: var(--primary); }
    .footer__bottom { border-top: 1px solid #1e293b; padding-top: 1.5rem; font-size: .8rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .footer__made { color: #334155; }
    .footer__made span { color: var(--primary); }

    /* ── ANIMATIONS ── */
    ${animations ? `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(28px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-32px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(.94); }
      to { opacity: 1; transform: scale(1); }
    }

    .animate { opacity: 0; }
    .animate.visible { animation: fadeInUp .65s cubic-bezier(.4,0,.2,1) forwards; }
    .animate-fade.visible { animation: fadeIn .65s ease forwards; }
    .animate-left.visible { animation: slideInLeft .65s cubic-bezier(.4,0,.2,1) forwards; }
    .animate-scale.visible { animation: scaleIn .5s cubic-bezier(.4,0,.2,1) forwards; }

    .delay-1 { animation-delay: .1s !important; }
    .delay-2 { animation-delay: .2s !important; }
    .delay-3 { animation-delay: .3s !important; }
    .delay-4 { animation-delay: .4s !important; }
    .delay-5 { animation-delay: .5s !important; }
    ` : `
    .animate, .animate-fade, .animate-left, .animate-scale { opacity: 1; }
    `}

    /* ── RESPONSIVE ── */
    @media (max-width: 768px) {
      section { padding: 70px 5%; }
      section:first-of-type { padding-top: 110px; }
      .nav__links { display: none; }
      .grid-2 { grid-template-columns: 1fr; }
      h2 { font-size: 1.8rem; }
    }
    @media (max-width: 480px) {
      section { padding: 60px 4%; }
      h2 { font-size: 1.5rem; }
    }
  `;
}

/* ═══════════════════════════════════════════════════
   GÉNÉRATEUR JAVASCRIPT COMMUN
   Animations IntersectionObserver + navbar scroll
═══════════════════════════════════════════════════ */
function generateBaseJS(config) {
  return `
    // Navbar scroll effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
      nav && nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Smooth scroll nav links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
      });
    });

    ${config.animations ? `
    // IntersectionObserver pour animations d'entrée
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.animate, .animate-fade, .animate-left, .animate-scale')
      .forEach(el => observer.observe(el));
    ` : ''}

    ${config.particles ? `
    // Particules canvas hero
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const particles = Array.from({length: 40}, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - .5) * .4,
        vy: (Math.random() - .5) * .4,
        r: Math.random() * 2 + 1,
        o: Math.random() * .4 + .1
      }));
      function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,' + p.o + ')';
          ctx.fill();
        });
        requestAnimationFrame(animateParticles);
      }
      animateParticles();
    }
    ` : ''}
  `;
}

/* ═══════════════════════════════════════════════════
   TEMPLATE 1 : RESTAURANT
═══════════════════════════════════════════════════ */
function generateRestaurant(config) {
  const { companyName, slogan, description, email, phone, address, primaryColor } = config;

  const css = generateBaseCSS(config) + `
    /* ── HERO RESTAURANT ── */
    .hero {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      display: flex; align-items: center;
      position: relative; overflow: hidden;
      padding-top: 68px;
    }
    .hero::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 80% 60% at 60% 40%, rgba(${hexToRgb(primaryColor)}, .25) 0%, transparent 70%);
    }
    .hero__inner { position: relative; z-index: 1; max-width: 700px; }
    .hero__badge {
      display: inline-flex; align-items: center; gap: .5rem;
      background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.15);
      padding: .4rem 1rem; border-radius: 999px;
      font-size: .8rem; font-weight: 600; color: rgba(255,255,255,.8);
      margin-bottom: 1.5rem; backdrop-filter: blur(8px);
    }
    .hero h1 {
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-weight: 900; color: white;
      line-height: 1.08; letter-spacing: -.04em;
      margin-bottom: 1.25rem;
    }
    .hero h1 em { color: var(--primary); font-style: normal; }
    .hero__sub { font-size: 1.15rem; color: rgba(255,255,255,.65); max-width: 520px; line-height: 1.7; margin-bottom: 2.5rem; }
    .hero__actions { display: flex; gap: 1rem; flex-wrap: wrap; }
    .hero__stat {
      position: absolute; bottom: 48px; right: 5%;
      display: flex; gap: 2rem;
    }
    .stat-item { text-align: center; }
    .stat-item__num { font-size: 1.8rem; font-weight: 900; color: white; letter-spacing: -.03em; }
    .stat-item__label { font-size: .75rem; color: rgba(255,255,255,.5); text-transform: uppercase; letter-spacing: .08em; }

    /* ── ABOUT ── */
    .about { background: #fff; }
    .about__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
    .about__visual {
      position: relative; border-radius: calc(var(--radius) * 2);
      overflow: hidden; height: 420px;
    }
    .about__img-placeholder {
      width: 100%; height: 100%;
      background: linear-gradient(135deg, ${primaryColor}30, ${primaryColor}60);
      display: flex; align-items: center; justify-content: center;
      font-size: 5rem;
    }
    .about__badge-float {
      position: absolute; bottom: 24px; left: 24px;
      background: white; border-radius: var(--radius);
      padding: 1rem 1.25rem;
      box-shadow: 0 8px 24px rgba(0,0,0,.12);
      display: flex; align-items: center; gap: .75rem;
    }
    .about__badge-icon { font-size: 1.5rem; }
    .about__badge-text strong { display: block; font-weight: 700; color: #0f172a; font-size: .9rem; }
    .about__badge-text span { font-size: .75rem; color: #64748b; }
    .about__features { list-style: none; display: flex; flex-direction: column; gap: .75rem; margin: 1.5rem 0 2rem; }
    .about__features li {
      display: flex; align-items: center; gap: .75rem;
      font-size: .95rem; color: #475569;
    }
    .about__features li::before {
      content: '✓'; width: 20px; height: 20px;
      background: var(--primary); color: white;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      font-size: .65rem; font-weight: 700; flex-shrink: 0;
    }

    /* ── MENU ── */
    .menu { background: #f8fafc; }
    .menu__tabs { display: flex; gap: .5rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap; }
    .menu__tab {
      padding: .5rem 1.25rem; border-radius: 999px; border: 2px solid #e2e8f0;
      font-size: .85rem; font-weight: 600; color: #64748b; cursor: pointer; transition: all .2s;
      background: white;
    }
    .menu__tab.active, .menu__tab:hover { border-color: var(--primary); color: var(--primary); background: rgba(${hexToRgb(primaryColor)}, .06); }
    .menu__item {
      display: flex; align-items: center; gap: 1.25rem;
      padding: 1.25rem; background: white; border-radius: var(--radius);
      border: 1px solid #f1f5f9; transition: all .25s;
    }
    .menu__item:hover { border-color: var(--primary); box-shadow: 0 4px 16px rgba(0,0,0,.08); }
    .menu__emoji { font-size: 2rem; flex-shrink: 0; width: 52px; height: 52px; background: #f8fafc; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; }
    .menu__info { flex: 1; }
    .menu__name { font-weight: 700; color: #0f172a; margin-bottom: .2rem; }
    .menu__desc { font-size: .85rem; color: #64748b; }
    .menu__price { font-size: 1.1rem; font-weight: 800; color: var(--primary); white-space: nowrap; }

    /* ── GALLERY ── */
    .gallery { background: white; }
    .gallery__grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 220px);
      gap: 1rem;
    }
    .gallery__item {
      border-radius: var(--radius); overflow: hidden;
      display: flex; align-items: center; justify-content: center;
      font-size: 3rem;
      transition: transform .3s;
    }
    .gallery__item:hover { transform: scale(.98); }
    .gallery__item:nth-child(1) { grid-column: span 2; background: linear-gradient(135deg, ${primaryColor}40, ${primaryColor}80); }
    .gallery__item:nth-child(2) { background: linear-gradient(135deg, #fbbf2440, #f97316aa); }
    .gallery__item:nth-child(3) { background: linear-gradient(135deg, #10b98140, #0ea5e9aa); }
    .gallery__item:nth-child(4) { background: linear-gradient(135deg, #8b5cf640, #6366f1aa); }
    .gallery__item:nth-child(5) { grid-column: span 2; background: linear-gradient(135deg, #f4436640, #e11d48aa); }

    /* ── CONTACT ── */
    .contact { background: #0f172a; }
    .contact h2 { color: white; }
    .contact .section-sub { color: rgba(255,255,255,.6); }
    .contact__grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 4rem; align-items: start; }
    .contact__info { display: flex; flex-direction: column; gap: 1.5rem; }
    .contact__item { display: flex; align-items: flex-start; gap: 1rem; }
    .contact__icon {
      width: 44px; height: 44px; border-radius: var(--radius);
      background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem; flex-shrink: 0;
    }
    .contact__item-text strong { display: block; color: white; font-weight: 600; font-size: .9rem; margin-bottom: .2rem; }
    .contact__item-text span { color: rgba(255,255,255,.5); font-size: .85rem; }
    .contact__form { display: flex; flex-direction: column; gap: 1rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-input {
      width: 100%; padding: .85rem 1.1rem;
      background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1);
      border-radius: var(--radius); color: white; font-size: .9rem; font-family: inherit;
      transition: border-color .2s; outline: none;
    }
    .form-input::placeholder { color: rgba(255,255,255,.3); }
    .form-input:focus { border-color: var(--primary); background: rgba(255,255,255,.08); }
    textarea.form-input { min-height: 120px; resize: vertical; }

    @media (max-width: 768px) {
      .about__grid, .contact__grid { grid-template-columns: 1fr; }
      .gallery__grid { grid-template-columns: repeat(2, 1fr); grid-template-rows: auto; }
      .gallery__item:nth-child(1), .gallery__item:nth-child(5) { grid-column: span 1; }
      .form-row { grid-template-columns: 1fr; }
      .hero__stat { position: static; margin-top: 3rem; justify-content: center; }
    }
  `;

  const html = `
    <!-- NAVIGATION -->
    <nav>
      <div class="nav__logo">${companyName}</div>
      <ul class="nav__links">
        <li><a href="#about">À propos</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#gallery">Galerie</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button class="nav__cta">Réserver une table</button>
    </nav>

    <!-- HERO -->
    <section class="hero" id="hero">
      <div class="hero__inner">
        <div class="hero__badge animate animate-fade">⭐ Élu meilleur restaurant 2024</div>
        <h1 class="animate">Une cuisine <em>d'exception</em> qui éveille les sens</h1>
        <p class="hero__sub animate delay-1">${slogan} — ${description}</p>
        <div class="hero__actions animate delay-2">
          <button class="btn">🍽️ Réserver maintenant</button>
          <button class="btn-outline" style="color:white;border-color:rgba(255,255,255,.3)">Voir le menu</button>
        </div>
      </div>
      <div class="hero__stat animate-fade delay-3">
        <div class="stat-item"><div class="stat-item__num">12+</div><div class="stat-item__label">Années d'expérience</div></div>
        <div class="stat-item"><div class="stat-item__num">4.9</div><div class="stat-item__label">Note moyenne</div></div>
        <div class="stat-item"><div class="stat-item__num">800+</div><div class="stat-item__label">Avis clients</div></div>
      </div>
    </section>

    <!-- À PROPOS -->
    <section class="about" id="about">
      <div class="about__grid">
        <div class="about__visual animate-left">
          <div class="about__img-placeholder">🍴</div>
          <div class="about__badge-float">
            <div class="about__badge-icon">👨‍🍳</div>
            <div class="about__badge-text">
              <strong>Chef Étoilé</strong>
              <span>Michelin 2023-2024</span>
            </div>
          </div>
        </div>
        <div class="animate">
          <span class="section-label">Notre histoire</span>
          <h2>L'art de la gastronomie française</h2>
          <p class="section-sub">${description} Chaque plat est une œuvre, chaque repas un voyage sensoriel inoubliable.</p>
          <ul class="about__features">
            <li>Ingrédients locaux et de saison</li>
            <li>Recettes transmises de génération en génération</li>
            <li>Cave à vins sélectionnée par un sommelier expert</li>
            <li>Cadre intimiste et raffiné</li>
          </ul>
          <button class="btn">Découvrir notre histoire</button>
        </div>
      </div>
    </section>

    <!-- MENU -->
    <section class="menu" id="menu">
      <div class="section-header animate">
        <span class="section-label">Carte du jour</span>
        <h2>Notre menu signature</h2>
        <p class="section-sub">Des saveurs authentiques revisitées avec créativité</p>
      </div>
      <div class="menu__tabs">
        <button class="menu__tab active">Entrées</button>
        <button class="menu__tab">Plats</button>
        <button class="menu__tab">Desserts</button>
        <button class="menu__tab">Boissons</button>
      </div>
      <div class="grid-3">
        ${[
          { e: '🥗', n: 'Salade de chèvre chaud', d: 'Miel, noix, roquette et vinaigrette maison', p: '14€' },
          { e: '🍤', n: 'Foie gras maison', d: 'Toast brioché, chutney de figues et Sauternes', p: '22€' },
          { e: '🫙', n: 'Velouté de saison', d: 'Crème fraîche, herbes aromatiques du jardin', p: '11€' }
        ].map((item, i) => `
          <div class="menu__item animate delay-${i+1}">
            <div class="menu__emoji">${item.e}</div>
            <div class="menu__info"><div class="menu__name">${item.n}</div><div class="menu__desc">${item.d}</div></div>
            <div class="menu__price">${item.p}</div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- GALERIE -->
    <section class="gallery" id="gallery">
      <div class="section-header animate">
        <span class="section-label">Galerie</span>
        <h2>L'ambiance de ${companyName}</h2>
      </div>
      <div class="gallery__grid animate-scale">
        <div class="gallery__item">🍽️</div>
        <div class="gallery__item">🥂</div>
        <div class="gallery__item">👨‍🍳</div>
        <div class="gallery__item">🌿</div>
        <div class="gallery__item">✨</div>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="contact" id="contact">
      <div class="section-header animate">
        <span class="section-label" style="background:rgba(255,255,255,.1);color:rgba(255,255,255,.7)">Nous trouver</span>
        <h2>Venez nous rendre visite</h2>
        <p class="section-sub">Réservez votre table ou envoyez-nous un message</p>
      </div>
      <div class="contact__grid">
        <div class="contact__info animate-left">
          <div class="contact__item">
            <div class="contact__icon">📍</div>
            <div class="contact__item-text"><strong>Adresse</strong><span>${address}</span></div>
          </div>
          <div class="contact__item">
            <div class="contact__icon">📞</div>
            <div class="contact__item-text"><strong>Téléphone</strong><span>${phone}</span></div>
          </div>
          <div class="contact__item">
            <div class="contact__icon">✉️</div>
            <div class="contact__item-text"><strong>Email</strong><span>${email}</span></div>
          </div>
          <div class="contact__item">
            <div class="contact__icon">🕐</div>
            <div class="contact__item-text"><strong>Horaires</strong><span>Mar–Dim : 12h–14h30 | 19h–22h30</span></div>
          </div>
        </div>
        <form class="contact__form animate" onsubmit="return false">
          <div class="form-row">
            <input type="text" class="form-input" placeholder="Votre prénom" />
            <input type="text" class="form-input" placeholder="Votre nom" />
          </div>
          <input type="email" class="form-input" placeholder="Email" />
          <input type="text" class="form-input" placeholder="Nombre de personnes" />
          <textarea class="form-input" placeholder="Message ou demande spéciale…"></textarea>
          <button type="submit" class="btn" style="width:100%;justify-content:center">Envoyer la demande</button>
        </form>
      </div>
    </section>
  `;

  return { css, html };
}

/* ═══════════════════════════════════════════════════
   TEMPLATE 2 : PORTFOLIO
═══════════════════════════════════════════════════ */
function generatePortfolio(config) {
  const { companyName, slogan, description, email, phone } = config;

  const css = generateBaseCSS(config) + `
    /* ── HERO PORTFOLIO ── */
    .hero {
      min-height: 100vh; display: flex; align-items: center;
      background: #fafafa; position: relative; overflow: hidden;
    }
    .hero::before {
      content: ''; position: absolute; top: -200px; right: -200px;
      width: 600px; height: 600px; border-radius: 50%;
      background: radial-gradient(circle, ${config.primaryColor}20 0%, transparent 70%);
    }
    .hero::after {
      content: ''; position: absolute; bottom: -100px; left: -100px;
      width: 400px; height: 400px; border-radius: 50%;
      background: radial-gradient(circle, ${config.secondaryColor}15 0%, transparent 70%);
    }
    .hero__inner { position: relative; z-index: 1; }
    .hero__eyebrow {
      display: flex; align-items: center; gap: .75rem;
      font-size: .85rem; font-weight: 600; color: #64748b;
      margin-bottom: 1.5rem;
    }
    .hero__dot { width: 8px; height: 8px; background: var(--primary); border-radius: 50%; animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.5)} }
    .hero h1 {
      font-size: clamp(2.8rem, 7vw, 5.5rem);
      font-weight: 900; color: #0f172a;
      line-height: 1.0; letter-spacing: -.05em; margin-bottom: 1.5rem;
    }
    .hero h1 .highlight {
      -webkit-text-fill-color: transparent;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      -webkit-background-clip: text; background-clip: text;
    }
    .hero__sub { font-size: 1.15rem; color: #475569; max-width: 500px; line-height: 1.7; margin-bottom: 2.5rem; }
    .hero__chips { display: flex; gap: .6rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
    .chip {
      padding: .3rem .85rem; background: white; border: 1.5px solid #e2e8f0;
      border-radius: 999px; font-size: .8rem; font-weight: 600; color: #475569;
      transition: all .2s;
    }
    .chip:hover { border-color: var(--primary); color: var(--primary); }
    .hero__scroll { position: absolute; bottom: 32px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: .5rem; }
    .hero__scroll span { font-size: .75rem; color: #94a3b8; text-transform: uppercase; letter-spacing: .1em; }
    .scroll-line { width: 1px; height: 40px; background: linear-gradient(to bottom, #e2e8f0, transparent); }

    /* ── ABOUT ── */
    .about { background: white; }
    .about__grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 5rem; align-items: center; }
    .avatar {
      width: 120px; height: 120px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      display: flex; align-items: center; justify-content: center;
      font-size: 3rem; margin-bottom: 2rem;
      box-shadow: 0 8px 32px rgba(${hexToRgb(config.primaryColor)}, .3);
    }
    .about__text h2 { font-size: 2.2rem; margin-bottom: 1rem; }
    .about__cards { display: flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap; }
    .about-mini-card {
      flex: 1; min-width: 100px; padding: 1rem;
      background: #f8fafc; border-radius: var(--radius); text-align: center;
    }
    .about-mini-card strong { display: block; font-size: 1.6rem; font-weight: 900; color: var(--primary); }
    .about-mini-card span { font-size: .75rem; color: #64748b; }

    /* ── SKILLS ── */
    .skills { background: #f8fafc; }
    .skill-category { margin-bottom: 2.5rem; }
    .skill-category h3 { font-size: 1rem; font-weight: 700; color: #0f172a; margin-bottom: 1.25rem; display: flex; align-items: center; gap: .5rem; }
    .skill-tags { display: flex; flex-wrap: wrap; gap: .6rem; }
    .skill-tag {
      padding: .45rem 1rem; background: white; border: 1.5px solid #e2e8f0;
      border-radius: var(--radius); font-size: .85rem; font-weight: 600; color: #374151;
      transition: all .2s; cursor: default;
    }
    .skill-tag:hover { border-color: var(--primary); color: var(--primary); transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,.08); }
    .skill-tag.featured { background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; border-color: transparent; }

    /* ── PROJETS ── */
    .projects { background: white; }
    .project-card { overflow: hidden; }
    .project-card__visual {
      height: 200px; border-radius: calc(var(--radius) * 1.2);
      margin-bottom: 1.25rem; display: flex; align-items: center;
      justify-content: center; font-size: 3rem; position: relative; overflow: hidden;
    }
    .project-card__visual::after {
      content: '↗'; position: absolute; top: 12px; right: 12px;
      width: 32px; height: 32px; background: rgba(255,255,255,.2);
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      font-size: .9rem; color: white; backdrop-filter: blur(4px);
    }
    .project-card__tags { display: flex; gap: .4rem; flex-wrap: wrap; margin: .75rem 0; }
    .project-tag { padding: .2rem .6rem; background: rgba(${hexToRgb(config.primaryColor)},.1); color: var(--primary); border-radius: 4px; font-size: .72rem; font-weight: 600; }
    .project-card h3 { font-size: 1.1rem; font-weight: 700; color: #0f172a; margin-bottom: .4rem; }
    .project-card p { font-size: .875rem; color: #64748b; line-height: 1.6; }

    /* ── CONTACT ── */
    .contact { background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%); }
    .contact h2, .contact .section-sub { color: white; }
    .contact .section-sub { color: rgba(255,255,255,.75); }
    .contact__inner { max-width: 600px; margin: 0 auto; text-align: center; }
    .contact__links { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 2.5rem; }
    .contact-link {
      display: flex; align-items: center; gap: .6rem;
      padding: .75rem 1.5rem; background: rgba(255,255,255,.15);
      border: 1px solid rgba(255,255,255,.25); border-radius: var(--radius);
      color: white; font-weight: 600; font-size: .9rem;
      transition: all .2s; backdrop-filter: blur(8px);
    }
    .contact-link:hover { background: rgba(255,255,255,.25); transform: translateY(-2px); }
  `;

  const html = `
    <nav>
      <div class="nav__logo">${companyName}</div>
      <ul class="nav__links">
        <li><a href="#about">À propos</a></li>
        <li><a href="#skills">Compétences</a></li>
        <li><a href="#projects">Projets</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button class="nav__cta">Me contacter</button>
    </nav>

    <section class="hero" id="hero">
      <div class="hero__inner">
        <div class="hero__eyebrow animate-fade">
          <div class="hero__dot"></div>
          <span>Disponible pour de nouvelles opportunités</span>
        </div>
        <h1 class="animate">Créateur <br/><span class="highlight">d'expériences</span><br/>digitales</h1>
        <p class="hero__sub animate delay-1">${slogan} — ${description}</p>
        <div class="hero__chips animate delay-2">
          ${['UI/UX Design', 'Développement Web', 'React', 'Figma', 'Motion Design'].map(t => `<span class="chip">${t}</span>`).join('')}
        </div>
        <div class="animate delay-3">
          <button class="btn">Voir mes projets</button>
          &nbsp;&nbsp;
          <button class="btn-outline">Télécharger CV</button>
        </div>
      </div>
      <div class="hero__scroll">
        <span>Défiler</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="about" id="about">
      <div class="about__grid">
        <div class="animate-left">
          <div class="avatar">👤</div>
          <h2>${companyName}</h2>
          <p class="section-sub">${description}</p>
          <div class="about__cards">
            <div class="about-mini-card"><strong>5+</strong><span>Années d'exp.</span></div>
            <div class="about-mini-card"><strong>48</strong><span>Projets livrés</span></div>
            <div class="about-mini-card"><strong>32</strong><span>Clients satisfaits</span></div>
          </div>
        </div>
        <div class="animate">
          <span class="section-label">À propos</span>
          <h2>Ma vision du design</h2>
          <p class="section-sub">Je conçois des interfaces qui allient esthétique et performance. Chaque projet est une opportunité de créer quelque chose d'unique.</p>
          <br/>
          <button class="btn">En savoir plus</button>
        </div>
      </div>
    </section>

    <section class="skills" id="skills">
      <div class="section-header animate">
        <span class="section-label">Expertise</span>
        <h2>Mes compétences</h2>
      </div>
      <div class="grid-2">
        ${[
          { icon: '🎨', cat: 'Design', tags: ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop', 'Prototypage', 'UI Design', 'UX Research'] },
          { icon: '💻', cat: 'Développement', tags: ['HTML/CSS', 'JavaScript', 'React', 'TypeScript', 'Node.js', 'Git', 'REST APIs'] }
        ].map((c, i) => `
          <div class="skill-category animate delay-${i+1}">
            <h3>${c.icon} ${c.cat}</h3>
            <div class="skill-tags">
              ${c.tags.map((t, j) => `<span class="skill-tag${j < 2 ? ' featured' : ''}">${t}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="projects" id="projects">
      <div class="section-header animate">
        <span class="section-label">Portfolio</span>
        <h2>Projets récents</h2>
      </div>
      <div class="grid-3">
        ${[
          { e: '🛒', c: 'linear-gradient(135deg, #6366f140, #8b5cf680)', n: 'Plateforme E-commerce', t: ['React', 'Node.js', 'MongoDB'], d: 'Refonte complète d\'une boutique en ligne. +180% de conversions.' },
          { e: '📊', c: 'linear-gradient(135deg, #0ea5e940, #6366f180)', n: 'Dashboard Analytics', t: ['Vue.js', 'D3.js', 'API'], d: 'Interface de visualisation data pour 50k utilisateurs actifs.' },
          { e: '📱', c: 'linear-gradient(135deg, #10b98140, #0ea5e980)', n: 'App Mobile Fintech', t: ['React Native', 'UX', 'Figma'], d: 'Application bancaire primée au Mobile UX Awards 2024.' }
        ].map((p, i) => `
          <div class="card project-card animate delay-${i+1}">
            <div class="project-card__visual" style="background:${p.c}">${p.e}</div>
            <div class="project-card__tags">${p.t.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
            <h3>${p.n}</h3>
            <p>${p.d}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="contact__inner animate">
        <span class="section-label" style="background:rgba(255,255,255,.15);color:white">Contact</span>
        <h2>Travaillons ensemble</h2>
        <p class="section-sub">Vous avez un projet ? Je suis disponible pour une collaboration freelance ou un poste en CDI.</p>
        <div class="contact__links">
          <a href="mailto:${email}" class="contact-link">✉️ ${email}</a>
          <a href="tel:${phone}" class="contact-link">📞 ${phone}</a>
          <a href="#" class="contact-link">💼 LinkedIn</a>
          <a href="#" class="contact-link">🐙 GitHub</a>
        </div>
      </div>
    </section>
  `;

  return { css, html };
}

/* ═══════════════════════════════════════════════════
   TEMPLATE 3 : AGENCE WEB
═══════════════════════════════════════════════════ */
function generateAgence(config) {
  const { companyName, slogan, description, email, phone, address } = config;

  const css = generateBaseCSS(config) + `
    .hero {
      min-height: 100vh; display: grid; place-items: center;
      background: #0a0f1e; text-align: center; position: relative; overflow: hidden;
    }
    .hero__bg {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 100% 80% at 50% -10%, ${config.primaryColor}30 0%, transparent 60%);
    }
    .hero__grid-lines {
      position: absolute; inset: 0;
      background-image: linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
      background-size: 64px 64px;
    }
    .hero__inner { position: relative; z-index: 1; max-width: 840px; }
    .hero__badge {
      display: inline-flex; align-items: center; gap: .5rem;
      border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.05);
      padding: .4rem 1rem; border-radius: 999px;
      font-size: .8rem; color: rgba(255,255,255,.6); margin-bottom: 2rem;
      backdrop-filter: blur(8px);
    }
    .hero__badge span { color: var(--primary); font-weight: 600; }
    .hero h1 {
      font-size: clamp(2.5rem, 7vw, 5rem); font-weight: 900; color: white;
      line-height: 1.1; letter-spacing: -.04em; margin-bottom: 1.5rem;
    }
    .hero h1 strong { color: var(--primary); }
    .hero__sub { font-size: 1.1rem; color: rgba(255,255,255,.55); max-width: 580px; margin: 0 auto 2.5rem; line-height: 1.7; }
    .hero__ctas { display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; }
    .hero__clients { position: absolute; bottom: 40px; left: 0; right: 0; text-align: center; }
    .hero__clients p { font-size: .75rem; text-transform: uppercase; letter-spacing: .1em; color: rgba(255,255,255,.3); margin-bottom: 1rem; }
    .clients-logos { display: flex; justify-content: center; gap: 2.5rem; flex-wrap: wrap; }
    .client-logo { font-size: .85rem; font-weight: 700; color: rgba(255,255,255,.2); letter-spacing: .05em; }

    .services { background: white; }
    .service-card { position: relative; overflow: hidden; }
    .service-card__num {
      font-size: 3.5rem; font-weight: 900; color: var(--primary);
      opacity: .08; position: absolute; top: 1rem; right: 1.25rem;
      line-height: 1; font-family: monospace;
    }
    .service-icon {
      width: 52px; height: 52px; border-radius: var(--radius);
      background: linear-gradient(135deg, ${config.primaryColor}20, ${config.secondaryColor}20);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.4rem; margin-bottom: 1.25rem;
    }
    .service-card h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: .6rem; }
    .service-card p { font-size: .875rem; color: #64748b; line-height: 1.6; }

    .realisations { background: #f8fafc; }
    .realisation-card { overflow: hidden; }
    .realisation-card__img { height: 180px; border-radius: var(--radius); margin-bottom: 1rem; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; }
    .realisation-card__meta { display: flex; justify-content: space-between; align-items: center; font-size: .75rem; color: #94a3b8; margin-bottom: .5rem; }
    .realisation-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: .3rem; }
    .result-badge { display: inline-block; padding: .2rem .6rem; background: #dcfce7; color: #166534; border-radius: 4px; font-size: .72rem; font-weight: 700; }

    .temoignages { background: white; }
    .temoignage-card { position: relative; padding-top: 2.5rem; }
    .quote-mark {
      position: absolute; top: 1.25rem; left: 1.5rem;
      font-size: 3rem; color: var(--primary); opacity: .15; line-height: 1; font-family: Georgia, serif;
    }
    .temoignage-card p { font-size: .95rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem; font-style: italic; }
    .temoignage-author { display: flex; align-items: center; gap: .75rem; }
    .author-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      display: flex; align-items: center; justify-content: center; font-size: .9rem;
    }
    .author-info strong { display: block; font-size: .875rem; font-weight: 700; color: #0f172a; }
    .author-info span { font-size: .75rem; color: #94a3b8; }
    .stars { color: #f59e0b; font-size: .85rem; margin-bottom: .5rem; }

    .contact { background: #0a0f1e; }
    .contact h2 { color: white; }
    .contact .section-sub { color: rgba(255,255,255,.55); }
    .contact__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
    .contact__info-item { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
    .contact__info-icon { font-size: 1.25rem; }
    .contact__info-text strong { display: block; color: white; font-size: .875rem; margin-bottom: .2rem; }
    .contact__info-text span { color: rgba(255,255,255,.45); font-size: .82rem; }
    .form-input {
      width: 100%; padding: .85rem 1.1rem;
      background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1);
      border-radius: var(--radius); color: white; font-family: inherit; font-size: .9rem; outline: none;
      transition: border-color .2s; margin-bottom: .85rem;
    }
    .form-input::placeholder { color: rgba(255,255,255,.3); }
    .form-input:focus { border-color: var(--primary); }
    textarea.form-input { min-height: 110px; resize: vertical; }

    @media (max-width: 768px) { .contact__grid { grid-template-columns: 1fr; } }
  `;

  const html = `
    <nav>
      <div class="nav__logo">${companyName}</div>
      <ul class="nav__links">
        <li><a href="#services">Services</a></li>
        <li><a href="#realisations">Réalisations</a></li>
        <li><a href="#temoignages">Témoignages</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button class="nav__cta">Devis gratuit</button>
    </nav>

    <section class="hero" id="hero">
      <div class="hero__bg"></div>
      <div class="hero__grid-lines"></div>
      <div class="hero__inner">
        <div class="hero__badge animate-fade">🏆 Agence <span>Top 10</span> France 2024</div>
        <h1 class="animate">Nous créons des <strong>sites web</strong> qui convertissent</h1>
        <p class="hero__sub animate delay-1">${slogan} — ${description}</p>
        <div class="hero__ctas animate delay-2">
          <button class="btn">Démarrer un projet</button>
          <button class="btn-outline" style="color:white;border-color:rgba(255,255,255,.2)">Voir nos réalisations</button>
        </div>
      </div>
      <div class="hero__clients animate-fade delay-4">
        <p>Ils nous font confiance</p>
        <div class="clients-logos">
          ${['LVMH', 'Renault', 'BNP', 'Airbus', 'Decathlon'].map(c => `<span class="client-logo">${c}</span>`).join('')}
        </div>
      </div>
    </section>

    <section class="services" id="services">
      <div class="section-header animate">
        <span class="section-label">Ce que nous faisons</span>
        <h2>Nos services digitaux</h2>
        <p class="section-sub">Des solutions complètes pour votre présence en ligne</p>
      </div>
      <div class="grid-3">
        ${[
          { n: '01', i: '🎨', t: 'Design UI/UX', d: 'Interfaces intuitives et esthétiques pensées pour vos utilisateurs.' },
          { n: '02', i: '💻', t: 'Développement Web', d: 'Applications performantes, scalables et maintenables.' },
          { n: '03', i: '📈', t: 'SEO & Marketing', d: 'Visibilité organique et croissance durable sur les moteurs de recherche.' },
          { n: '04', i: '⚡', t: 'Performance', d: 'Optimisation Core Web Vitals pour une expérience irréprochable.' },
          { n: '05', i: '🔒', t: 'Sécurité', d: 'Protection avancée de vos données et de vos utilisateurs.' },
          { n: '06', i: '🔧', t: 'Maintenance', d: 'Suivi proactif, mises à jour et support technique réactif.' }
        ].map((s, i) => `
          <div class="card service-card animate delay-${(i%3)+1}">
            <div class="service-card__num">${s.n}</div>
            <div class="service-icon">${s.i}</div>
            <h3>${s.t}</h3>
            <p>${s.d}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="realisations" id="realisations">
      <div class="section-header animate">
        <span class="section-label">Réalisations</span>
        <h2>Projets récents</h2>
      </div>
      <div class="grid-3">
        ${[
          { e: '🛒', c: 'linear-gradient(135deg,#6366f130,#8b5cf660)', cat: 'E-commerce', n: 'Refonte boutique Luxe', r: '+240% CA' },
          { e: '📱', c: 'linear-gradient(135deg,#0ea5e930,#6366f160)', cat: 'Application Web', n: 'Plateforme RH SaaS', r: '45k Users' },
          { e: '🌐', c: 'linear-gradient(135deg,#10b98130,#0ea5e960)', cat: 'Site Corporate', n: 'Groupe Industriel', r: '+320% Trafic' }
        ].map((r, i) => `
          <div class="card realisation-card animate delay-${i+1}">
            <div class="realisation-card__img" style="background:${r.c}">${r.e}</div>
            <div class="realisation-card__meta"><span>${r.cat}</span><span class="result-badge">${r.r}</span></div>
            <h3>${r.n}</h3>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="temoignages" id="temoignages">
      <div class="section-header animate">
        <span class="section-label">Témoignages</span>
        <h2>Ce que disent nos clients</h2>
      </div>
      <div class="grid-3">
        ${[
          { t: 'Une équipe exceptionnelle ! Résultats dépassant toutes nos attentes. Le nouveau site a transformé notre présence digitale.', a: 'Sophie M.', r: 'CEO, Tech Startup', av: '👩‍💼' },
          { t: 'Professionnalisme exemplaire, respect des délais et une qualité de code irréprochable. Partenaire de confiance depuis 3 ans.', a: 'Marc D.', r: 'DSI, Groupe Retail', av: '👨‍💼' },
          { t: 'Notre trafic a triplé en 6 mois. L\'équipe est réactive, créative et vraiment à l\'écoute de nos besoins spécifiques.', a: 'Lucie B.', r: 'CMO, E-commerce', av: '👩‍🎨' }
        ].map((tm, i) => `
          <div class="card temoignage-card animate delay-${i+1}">
            <div class="quote-mark">"</div>
            <div class="stars">★★★★★</div>
            <p>${tm.t}</p>
            <div class="temoignage-author">
              <div class="author-avatar">${tm.av}</div>
              <div class="author-info"><strong>${tm.a}</strong><span>${tm.r}</span></div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="section-header animate">
        <span class="section-label" style="background:rgba(255,255,255,.08);color:rgba(255,255,255,.6)">Contact</span>
        <h2>Parlons de votre projet</h2>
        <p class="section-sub">Première consultation gratuite · Réponse sous 24h</p>
      </div>
      <div class="contact__grid animate">
        <div>
          <div class="contact__info-item"><span class="contact__info-icon">📍</span><div class="contact__info-text"><strong>Adresse</strong><span>${address}</span></div></div>
          <div class="contact__info-item"><span class="contact__info-icon">📞</span><div class="contact__info-text"><strong>Téléphone</strong><span>${phone}</span></div></div>
          <div class="contact__info-item"><span class="contact__info-icon">✉️</span><div class="contact__info-text"><strong>Email</strong><span>${email}</span></div></div>
        </div>
        <form onsubmit="return false">
          <input type="text" class="form-input" placeholder="Votre nom" />
          <input type="email" class="form-input" placeholder="Email" />
          <input type="text" class="form-input" placeholder="Sujet du projet" />
          <textarea class="form-input" placeholder="Décrivez votre projet…"></textarea>
          <button type="submit" class="btn" style="width:100%;justify-content:center">Envoyer le message 🚀</button>
        </form>
      </div>
    </section>
  `;

  return { css, html };
}

/* ═══════════════════════════════════════════════════
   TEMPLATE 4 : HÔTEL
═══════════════════════════════════════════════════ */
function generateHotel(config) {
  const { companyName, slogan, description, email, phone, address } = config;

  const css = generateBaseCSS(config) + `
    .hero {
      min-height: 100vh; display: flex; align-items: center;
      background: linear-gradient(170deg, #1a0a00 0%, #3d1a00 40%, #1a0a00 100%);
      position: relative; overflow: hidden;
    }
    .hero__pattern {
      position: absolute; inset: 0; opacity: .04;
      background-image: repeating-linear-gradient(45deg, #d4a754 0, #d4a754 1px, transparent 0, transparent 50%);
      background-size: 20px 20px;
    }
    .hero__glow {
      position: absolute; top: -20%; right: -10%;
      width: 60%; height: 80%; border-radius: 50%;
      background: radial-gradient(circle, ${config.primaryColor}25 0%, transparent 70%);
    }
    .hero__inner { position: relative; z-index: 1; max-width: 680px; }
    .hero__stars { font-size: 1.1rem; letter-spacing: .2em; margin-bottom: 1.5rem; color: ${config.accentColor}; }
    .hero h1 {
      font-size: clamp(2.5rem, 5.5vw, 4.2rem); font-weight: 900; color: white;
      line-height: 1.1; letter-spacing: -.03em; margin-bottom: 1.25rem;
    }
    .hero h1 em { color: ${config.accentColor}; font-style: normal; }
    .hero__sub { font-size: 1.05rem; color: rgba(255,255,255,.6); max-width: 500px; line-height: 1.7; margin-bottom: 2.5rem; }
    .hero__divider { width: 60px; height: 2px; background: ${config.accentColor}; margin: 1.5rem 0; }
    .booking-bar {
      position: absolute; bottom: 40px; left: 5%; right: 5%;
      background: rgba(255,255,255,.96); backdrop-filter: blur(12px);
      border-radius: calc(var(--radius) * 1.5); padding: 1.5rem 2rem;
      display: flex; gap: 1.25rem; align-items: flex-end; flex-wrap: wrap;
      box-shadow: 0 16px 48px rgba(0,0,0,.2);
    }
    .booking-field { flex: 1; min-width: 140px; }
    .booking-field label { display: block; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: #64748b; margin-bottom: .4rem; }
    .booking-field input, .booking-field select {
      width: 100%; padding: .65rem .9rem;
      border: 1.5px solid #e2e8f0; border-radius: var(--radius);
      font-size: .9rem; color: #0f172a; background: #f8fafc; outline: none;
      transition: border-color .2s; font-family: inherit;
    }
    .booking-field input:focus, .booking-field select:focus { border-color: var(--primary); }

    .chambres { background: white; }
    .chambre-card { overflow: hidden; }
    .chambre-card__img { height: 220px; border-radius: var(--radius); margin-bottom: 1.25rem; display: flex; align-items: center; justify-content: center; font-size: 3.5rem; position: relative; overflow: hidden; }
    .chambre-card__tag { position: absolute; top: 12px; left: 12px; padding: .25rem .7rem; border-radius: 999px; font-size: .72rem; font-weight: 700; }
    .chambre-card h3 { font-size: 1.15rem; font-weight: 700; margin-bottom: .3rem; }
    .chambre-card__desc { font-size: .85rem; color: #64748b; line-height: 1.5; margin-bottom: 1rem; }
    .chambre-card__amenities { display: flex; gap: .4rem; flex-wrap: wrap; margin-bottom: 1.25rem; }
    .amenity { font-size: .78rem; color: #475569; background: #f1f5f9; padding: .2rem .6rem; border-radius: 4px; }
    .chambre-card__footer { display: flex; justify-content: space-between; align-items: center; }
    .chambre-price strong { font-size: 1.4rem; font-weight: 900; color: var(--primary); }
    .chambre-price span { font-size: .75rem; color: #94a3b8; display: block; }

    .services-hotel { background: #0f172a; }
    .services-hotel h2 { color: white; }
    .services-hotel .section-sub { color: rgba(255,255,255,.55); }
    .service-luxury {
      text-align: center; padding: 2rem;
      background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08);
      border-radius: calc(var(--radius) * 1.5); transition: all .3s;
    }
    .service-luxury:hover { background: rgba(255,255,255,.08); transform: translateY(-4px); }
    .service-luxury__icon { font-size: 2.5rem; margin-bottom: 1rem; display: block; }
    .service-luxury h3 { font-size: 1rem; font-weight: 700; color: white; margin-bottom: .5rem; }
    .service-luxury p { font-size: .82rem; color: rgba(255,255,255,.4); line-height: 1.6; }

    .galerie { background: #fafaf8; }
    .galerie__masonry { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .galerie__item { border-radius: var(--radius); overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 3rem; transition: transform .3s; cursor: pointer; }
    .galerie__item:hover { transform: scale(.97); }
    .galerie__item:nth-child(1) { height: 260px; background: linear-gradient(135deg, ${config.primaryColor}40, ${config.primaryColor}80); grid-row: span 2; }
    .galerie__item:nth-child(2) { height: 180px; background: linear-gradient(135deg, #d4a75440, #b4843060); }
    .galerie__item:nth-child(3) { height: 180px; background: linear-gradient(135deg, #0ea5e940, #6366f160); }
    .galerie__item:nth-child(4) { height: 180px; background: linear-gradient(135deg, #10b98140, #059e5b60); }
    .galerie__item:nth-child(5) { height: 180px; background: linear-gradient(135deg, #f59e0b40, #d9780060); }

    .reservation { background: linear-gradient(135deg, var(--primary), var(--secondary)); }
    .reservation h2 { color: white; }
    .reservation .section-sub { color: rgba(255,255,255,.75); }
    .reservation__inner { max-width: 680px; margin: 0 auto; text-align: center; }
    .reservation__features { display: flex; justify-content: center; gap: 2rem; margin: 2rem 0; flex-wrap: wrap; }
    .res-feature { display: flex; align-items: center; gap: .5rem; font-size: .85rem; color: rgba(255,255,255,.8); font-weight: 500; }
  `;

  const html = `
    <nav>
      <div class="nav__logo">${companyName}</div>
      <ul class="nav__links">
        <li><a href="#chambres">Chambres</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#galerie">Galerie</a></li>
        <li><a href="#reservation">Réserver</a></li>
      </ul>
      <button class="nav__cta">Réserver maintenant</button>
    </nav>

    <section class="hero" id="hero">
      <div class="hero__pattern"></div>
      <div class="hero__glow"></div>
      <div class="hero__inner">
        <div class="hero__stars animate-fade">★★★★★</div>
        <h1 class="animate"><em>L'excellence</em> au cœur de votre séjour</h1>
        <div class="hero__divider"></div>
        <p class="hero__sub animate delay-1">${slogan} — ${description}</p>
        <div class="animate delay-2">
          <button class="btn">Découvrir nos chambres</button>
        </div>
      </div>
      <div class="booking-bar animate delay-3">
        <div class="booking-field"><label>Arrivée</label><input type="date" /></div>
        <div class="booking-field"><label>Départ</label><input type="date" /></div>
        <div class="booking-field"><label>Voyageurs</label><select><option>1 adulte</option><option>2 adultes</option><option>2 adultes + 1 enfant</option></select></div>
        <div class="booking-field"><label>Chambre</label><select><option>Standard</option><option>Supérieure</option><option>Suite</option></select></div>
        <button class="btn" style="white-space:nowrap;flex-shrink:0">Vérifier disponibilité</button>
      </div>
    </section>

    <section class="chambres" id="chambres">
      <div class="section-header animate">
        <span class="section-label">Hébergement</span>
        <h2>Nos chambres & suites</h2>
        <p class="section-sub">Chaque espace est conçu pour votre confort absolu</p>
      </div>
      <div class="grid-3">
        ${[
          { e: '🛏️', c: 'linear-gradient(135deg,#d4a75440,#b4843070)', t: 'Standard', tag: 'Classique', tc: '#92400e', tb: '#fef3c7', n: 'Chambre Standard', d: 'Confort moderne avec vue sur jardin.', am: ['WiFi', 'Climatisation', 'TV 4K', 'Minibar'], p: '120€' },
          { e: '✨', c: 'linear-gradient(135deg,#6366f130,#8b5cf660)', t: 'Supérieure', tag: 'Populaire', tc: '#3730a3', tb: '#ede9fe', n: 'Chambre Supérieure', d: 'Vue panoramique sur la ville ou la mer.', am: ['WiFi', 'Terrasse', 'Jacuzzi', 'Room Service'], p: '220€' },
          { e: '👑', c: 'linear-gradient(135deg,#f59e0b30,#d9780060)', t: 'Suite Royale', tag: 'Premium', tc: '#92400e', tb: '#fef3c7', n: 'Suite Royale', d: 'L\'excellence absolue pour un séjour d\'exception.', am: ['Concierge', 'Butler', 'Spa Privé', 'Terrasse XXL'], p: '650€' }
        ].map((c, i) => `
          <div class="card chambre-card animate delay-${i+1}">
            <div class="chambre-card__img" style="background:${c.c}">
              ${c.e}
              <span class="chambre-card__tag" style="background:${c.tb};color:${c.tc}">${c.tag}</span>
            </div>
            <h3>${c.n}</h3>
            <p class="chambre-card__desc">${c.d}</p>
            <div class="chambre-card__amenities">${c.am.map(a => `<span class="amenity">${a}</span>`).join('')}</div>
            <div class="chambre-card__footer">
              <div class="chambre-price"><strong>${c.p}</strong><span>/ nuit</span></div>
              <button class="btn">Réserver</button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="services-hotel" id="services">
      <div class="section-header animate">
        <span class="section-label" style="background:rgba(255,255,255,.08);color:rgba(255,255,255,.6)">Prestations</span>
        <h2>Services & équipements</h2>
        <p class="section-sub">Un art de vivre incomparable</p>
      </div>
      <div class="grid-4">
        ${[
          { i: '🧖', t: 'Spa & Bien-être', d: 'Soins luxueux et massages sur rendez-vous.' },
          { i: '🍽️', t: 'Restaurant Gastronomique', d: 'Chef étoilé, carte des saisons.' },
          { i: '🏊', t: 'Piscine Infinity', d: 'Vue imprenable, ouverte toute l\'année.' },
          { i: '🏋️', t: 'Fitness Center', d: 'Équipements premium disponibles 24h/24.' },
          { i: '🤝', t: 'Conciergerie', d: 'Assistance personnalisée à toute heure.' },
          { i: '🚗', t: 'Voiturier & Transfer', d: 'Service de navette aéroport inclus.' },
          { i: '💆', t: 'Room Service 24h', d: 'Carte complète disponible en chambre.' },
          { i: '📶', t: 'WiFi Premium', d: 'Connexion ultra-rapide dans tout l\'hôtel.' }
        ].map((s, i) => `
          <div class="service-luxury animate delay-${(i%4)+1}">
            <span class="service-luxury__icon">${s.i}</span>
            <h3>${s.t}</h3>
            <p>${s.d}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="galerie" id="galerie">
      <div class="section-header animate">
        <span class="section-label">Galerie</span>
        <h2>L'hôtel en images</h2>
      </div>
      <div class="galerie__masonry animate-scale">
        <div class="galerie__item">🏨</div>
        <div class="galerie__item">🌅</div>
        <div class="galerie__item">🍷</div>
        <div class="galerie__item">🌿</div>
        <div class="galerie__item">✨</div>
      </div>
    </section>

    <section class="reservation" id="reservation">
      <div class="reservation__inner animate">
        <span class="section-label" style="background:rgba(255,255,255,.15);color:white">Réservation</span>
        <h2>Séjournez chez nous</h2>
        <p class="section-sub">Réservez directement et bénéficiez du meilleur tarif garanti</p>
        <div class="reservation__features">
          <span class="res-feature">✓ Annulation gratuite</span>
          <span class="res-feature">✓ Meilleur prix garanti</span>
          <span class="res-feature">✓ Confirmation immédiate</span>
        </div>
        <button class="btn" style="background:white;color:var(--primary);font-size:1rem;padding:1rem 2.5rem">Réserver maintenant</button>
      </div>
    </section>
  `;

  return { css, html };
}

/* ═══════════════════════════════════════════════════
   TEMPLATE 5 : STARTUP
═══════════════════════════════════════════════════ */
function generateStartup(config) {
  const { companyName, slogan, description, email } = config;

  const css = generateBaseCSS(config) + `
    .hero {
      min-height: 100vh; display: flex; align-items: center;
      background: #fafbff; position: relative; overflow: hidden; text-align: center;
    }
    .hero::before {
      content: ''; position: absolute; top: -30%; left: 50%; transform: translateX(-50%);
      width: 900px; height: 600px; border-radius: 50%;
      background: radial-gradient(ellipse, ${config.primaryColor}12 0%, transparent 70%);
    }
    .hero__inner { position: relative; z-index: 1; max-width: 820px; margin: 0 auto; }
    .hero__label {
      display: inline-flex; align-items: center; gap: .5rem;
      background: linear-gradient(135deg, ${config.primaryColor}15, ${config.secondaryColor}15);
      border: 1px solid ${config.primaryColor}30;
      padding: .4rem 1rem; border-radius: 999px;
      font-size: .8rem; font-weight: 700; color: var(--primary); margin-bottom: 2rem;
    }
    .hero__label::before { content: ''; width: 6px; height: 6px; background: var(--primary); border-radius: 50%; animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100%{opacity:1}50%{opacity:.4} }
    .hero h1 {
      font-size: clamp(2.8rem, 7vw, 5.5rem); font-weight: 900; color: #0f172a;
      line-height: 1.05; letter-spacing: -.05em; margin-bottom: 1.5rem;
    }
    .hero h1 .grad {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .hero__sub { font-size: 1.15rem; color: #64748b; max-width: 560px; margin: 0 auto 2.5rem; line-height: 1.7; }
    .hero__cta-group { display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 3rem; }
    .hero__proof { display: flex; align-items: center; justify-content: center; gap: 1.25rem; flex-wrap: wrap; }
    .proof-item { display: flex; align-items: center; gap: .5rem; font-size: .82rem; color: #94a3b8; font-weight: 500; }
    .proof-item::before { content: '✓'; color: var(--primary); font-weight: 700; }

    .features { background: white; }
    .features__header-row { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 3.5rem; flex-wrap: wrap; gap: 1.5rem; }
    .feature-card { position: relative; overflow: hidden; }
    .feature-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--primary), var(--secondary)); border-radius: var(--radius) var(--radius) 0 0; opacity: 0; transition: opacity .3s; }
    .feature-card:hover::before { opacity: 1; }
    .feature-icon { width: 48px; height: 48px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; font-size: 1.3rem; margin-bottom: 1.25rem; }
    .feature-card h3 { font-size: 1.05rem; font-weight: 700; margin-bottom: .5rem; }
    .feature-card p { font-size: .875rem; color: #64748b; line-height: 1.6; }

    .stats { background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%); }
    .stats__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; text-align: center; }
    .stat-block { }
    .stat-block__num { font-size: 3rem; font-weight: 900; color: white; letter-spacing: -.04em; line-height: 1.1; }
    .stat-block__unit { color: rgba(255,255,255,.7); font-size: .8rem; font-weight: 600; margin-top: .25rem; }
    .stat-block__label { font-size: .85rem; color: rgba(255,255,255,.55); margin-top: .25rem; }
    @media (max-width: 640px) { .stats__grid { grid-template-columns: repeat(2, 1fr); } }

    .temoignages { background: #f8fafc; }
    .temoignage-card { padding: 2rem; }
    .temoignage-card__rating { font-size: .85rem; color: #f59e0b; margin-bottom: 1rem; }
    .temoignage-card p { font-size: .92rem; color: #475569; line-height: 1.7; margin-bottom: 1.5rem; }
    .temoignage-author { display: flex; align-items: center; gap: .75rem; }
    .author-ava { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--secondary)); display: flex; align-items: center; justify-content: center; font-size: .9rem; }
    .author-name { font-weight: 700; font-size: .875rem; color: #0f172a; }
    .author-role { font-size: .75rem; color: #94a3b8; }

    .contact { background: #0f172a; }
    .contact h2 { color: white; }
    .contact .section-sub { color: rgba(255,255,255,.55); }
    .contact__inner { max-width: 560px; margin: 0 auto; text-align: center; }
    .email-form { display: flex; gap: .75rem; margin-top: 2rem; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); border-radius: calc(var(--radius) * 1.5); padding: .5rem .5rem .5rem 1.25rem; }
    .email-form input { flex: 1; background: transparent; border: none; color: white; font-size: .95rem; outline: none; font-family: inherit; }
    .email-form input::placeholder { color: rgba(255,255,255,.3); }
    .email-form button { flex-shrink: 0; }
    .contact__guarantee { margin-top: 1.5rem; font-size: .8rem; color: rgba(255,255,255,.3); }
  `;

  const html = `
    <nav>
      <div class="nav__logo">${companyName}</div>
      <ul class="nav__links">
        <li><a href="#features">Fonctionnalités</a></li>
        <li><a href="#stats">Statistiques</a></li>
        <li><a href="#temoignages">Témoignages</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button class="nav__cta">Essai gratuit →</button>
    </nav>

    <section class="hero" id="hero">
      ${config.particles ? '<canvas id="particles-canvas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.4"></canvas>' : ''}
      <div class="hero__inner">
        <div class="hero__label animate-fade">🚀 Nouveau — v3.0 disponible</div>
        <h1 class="animate">La plateforme qui <br/><span class="grad">propulse</span> votre business</h1>
        <p class="hero__sub animate delay-1">${slogan} — ${description}</p>
        <div class="hero__cta-group animate delay-2">
          <button class="btn">Démarrer gratuitement →</button>
          <button class="btn-outline">Voir une démo ▶</button>
        </div>
        <div class="hero__proof animate delay-3">
          <span class="proof-item">Sans carte bancaire</span>
          <span class="proof-item">14 jours d'essai</span>
          <span class="proof-item">Annulez à tout moment</span>
          <span class="proof-item">Support 24/7</span>
        </div>
      </div>
    </section>

    <section class="features" id="features">
      <div class="features__header-row animate">
        <div>
          <span class="section-label">Fonctionnalités</span>
          <h2>Tout ce dont vous avez besoin</h2>
        </div>
        <p class="section-sub" style="max-width:340px;text-align:right">Une suite complète d'outils pour accélérer votre croissance</p>
      </div>
      <div class="grid-3">
        ${[
          { c: '#6366f120', i: '⚡', t: 'Ultra-rapide', d: 'Temps de chargement < 100ms. Performances optimisées pour convertir.' },
          { c: '#10b98120', i: '🔒', t: 'Sécurité maximale', d: 'Chiffrement AES-256, conformité RGPD, audits de sécurité hebdomadaires.' },
          { c: '#f59e0b20', i: '📊', t: 'Analytics avancés', d: 'Tableaux de bord temps réel, rapports personnalisés et prédictions IA.' },
          { c: '#0ea5e920', i: '🔗', t: 'Intégrations natives', d: '+200 intégrations : Slack, Notion, Salesforce, HubSpot et plus.' },
          { c: '#8b5cf620', i: '🤖', t: 'Automatisation IA', d: 'Workflows intelligents qui s\'adaptent à votre façon de travailler.' },
          { c: '#ef444420', i: '🎯', t: 'Scalabilité', d: 'Architecture pensée pour grandir : de 10 à 10 millions d\'utilisateurs.' }
        ].map((f, i) => `
          <div class="card feature-card animate delay-${(i%3)+1}">
            <div class="feature-icon" style="background:${f.c}">${f.i}</div>
            <h3>${f.t}</h3>
            <p>${f.d}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="stats" id="stats">
      <div class="stats__grid animate">
        ${[
          { n: '50K+', u: '', l: 'Clients actifs' },
          { n: '99.9', u: '%', l: 'Disponibilité SLA' },
          { n: '4.9', u: '/5', l: 'Note moyenne' },
          { n: '2.8M', u: '', l: 'Tâches automatisées' }
        ].map(s => `
          <div class="stat-block">
            <div class="stat-block__num">${s.n}<span style="font-size:2rem">${s.u}</span></div>
            <div class="stat-block__label">${s.l}</div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="temoignages" id="temoignages">
      <div class="section-header animate">
        <span class="section-label">Témoignages</span>
        <h2>Ils nous font confiance</h2>
      </div>
      <div class="grid-3">
        ${[
          { r: '★★★★★', t: 'Gain de temps énorme. Ce que nous faisions en 3h, on le fait en 20min. ROI positif dès la première semaine.', n: 'Thomas R.', ro: 'CTO, FinTech', a: '👨‍💻' },
          { r: '★★★★★', t: 'L\'interface la plus intuitive que j\'aie testée. L\'onboarding est parfait, support réactif. On ne reviendrait jamais en arrière.', n: 'Julie M.', ro: 'COO, Scale-up', a: '👩‍💼' },
          { r: '★★★★★', t: 'Migration depuis l\'ancien système en 2 jours. L\'équipe nous a accompagnés à chaque étape. Résultats impressionnants.', n: 'Kevin L.', ro: 'CEO, Agency', a: '👨‍🎨' }
        ].map((t, i) => `
          <div class="card temoignage-card animate delay-${i+1}">
            <div class="temoignage-card__rating">${t.r}</div>
            <p>${t.t}</p>
            <div class="temoignage-author">
              <div class="author-ava">${t.a}</div>
              <div><div class="author-name">${t.n}</div><div class="author-role">${t.ro}</div></div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="contact__inner animate">
        <span class="section-label" style="background:rgba(255,255,255,.08);color:rgba(255,255,255,.6)">Commencer</span>
        <h2>Prêt à accélérer ?</h2>
        <p class="section-sub">Rejoignez 50 000+ équipes qui font confiance à ${companyName}</p>
        <div class="email-form">
          <input type="email" placeholder="Entrez votre email professionnel" />
          <button class="btn">Démarrer gratuitement →</button>
        </div>
        <p class="contact__guarantee">🔒 Aucune carte bancaire requise · Annulation à tout moment</p>
      </div>
    </section>
  `;

  return { css, html };
}

/* ═══════════════════════════════════════════════════
   HELPER : hex → rgb components
═══════════════════════════════════════════════════ */
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}

/* ═══════════════════════════════════════════════════
   GÉNÉRATEUR PRINCIPAL
   Point d'entrée appelé par app.js
═══════════════════════════════════════════════════ */
function generateTemplate(templateId, config) {
  const generators = {
    restaurant: generateRestaurant,
    portfolio:  generatePortfolio,
    agence:     generateAgence,
    hotel:      generateHotel,
    startup:    generateStartup
  };

  const gen = generators[templateId] || generateStartup;
  const { css, html } = gen(config);
  const js = generateBaseJS(config);

  const font = config.fontFamily;
  const googleFontUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(font)}:wght@300;400;500;600;700;800;900&display=swap`;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${config.companyName}</title>
  <meta name="description" content="${config.slogan}"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="${googleFontUrl}" rel="stylesheet"/>
  <style>${css}</style>
</head>
<body>
${html}

<!-- FOOTER -->
<footer>
  <div class="footer__top">
    <div>
      <div class="footer__brand">${config.companyName}</div>
      <div class="footer__tagline">${config.slogan}</div>
    </div>
    <div class="footer__links">
      <a href="#">Mentions légales</a>
      <a href="#">Politique de confidentialité</a>
      <a href="#">Conditions d'utilisation</a>
      <a href="#">Sitemap</a>
    </div>
  </div>
  <div class="footer__bottom">
    <span>© ${new Date().getFullYear()} ${config.companyName}. Tous droits réservés.</span>
    <span class="footer__made">Créé avec <span>WebCraft Studio</span></span>
  </div>
</footer>

<script>
${js}
</script>
</body>
</html>`;
}
