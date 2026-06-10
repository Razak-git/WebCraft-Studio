/* ═══════════════════════════════════════════════════
   WEBCRAFT STUDIO — app.js
   Contrôleur principal : state, événements, preview
═══════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════════════════════════
   1. ÉTAT GLOBAL DE L'APPLICATION
═══════════════════════════════════════════════════ */
const AppState = {
  // Template actif
  template: 'startup',

  // Personnalisation design
  primaryColor:   '#6366f1',
  secondaryColor: '#8b5cf6',
  accentColor:    '#f59e0b',
  fontFamily:     'Inter',
  fontSize:       16,
  borderRadius:   12,
  buttonStyle:    'filled',
  animations:     true,
  hoverEffects:   true,
  particles:      false,

  // Contenu
  companyName:  'Mon Entreprise',
  slogan:       'L\'excellence à votre service',
  description:  'Nous offrons des services de qualité supérieure adaptés à vos besoins.',
  email:        'contact@monentreprise.com',
  phone:        '+33 1 23 45 67 89',
  address:      '12 rue de la Paix, 75001 Paris',
  instagram:    '@monentreprise',
  linkedin:     'linkedin.com/company/monentreprise',

  // UI
  viewport:     'desktop',
  theme:        'light',
  exportFormat: 'zip',
  isGenerating: false,

  // Debounce timer
  _debounceTimer: null
};

/* ═══════════════════════════════════════════════════
   2. SÉLECTEURS DOM
═══════════════════════════════════════════════════ */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

const DOM = {
  splash:           $('splash-screen'),
  frame:            $('preview-frame'),
  viewport:         $('preview-viewport'),
  viewportContainer:$('viewport-container'),
  previewInfo:      $('preview-info'),
  previewUrl:       $('preview-url'),
  projectDisplay:   $('project-name-display'),
  aiGenerating:     $('ai-generating'),
  templateGrid:     $('template-grid'),
  sectionsList:     $('sections-list'),
  exportModal:      $('export-modal'),
  toastContainer:   $('toast-container'),

  // Contrôles design
  colorPrimary:   $('color-primary'),
  colorSecondary: $('color-secondary'),
  colorAccent:    $('color-accent'),
  hexPrimary:     $('hex-primary'),
  hexSecondary:   $('hex-secondary'),
  hexAccent:      $('hex-accent'),
  fontSelect:     $('font-select'),
  fontSize:       $('font-size'),
  fontSizeVal:    $('font-size-val'),
  borderRadius:   $('border-radius'),
  borderRadiusVal:$('border-radius-val'),
  animScroll:     $('anim-scroll'),
  animHover:      $('anim-hover'),
  animParticles:  $('anim-particles'),

  // Contrôles contenu
  companyName:    $('company-name'),
  companySlogan:  $('company-slogan'),
  companyDesc:    $('company-desc'),
  contactEmail:   $('contact-email'),
  contactPhone:   $('contact-phone'),
  contactAddress: $('contact-address'),
  socialInstagram:$('social-instagram'),
  socialLinkedin: $('social-linkedin'),

  // Boutons
  btnExport:      $('btn-export'),
  btnConfirmExport: $('btn-confirm-export'),
  btnCancelExport:  $('btn-cancel-export'),
  btnRefresh:     $('btn-refresh'),
  themeToggle:    $('theme-toggle'),
  modalClose:     $('modal-close'),
  exportHtmlCard: $('export-html'),
  exportZipCard:  $('export-zip'),
  ftCss:          $('ft-css'),
  ftJs:           $('ft-js')
};

/* ═══════════════════════════════════════════════════
   3. INITIALISATION
═══════════════════════════════════════════════════ */
function init() {
  // Splash screen : disparaît après animation
  setTimeout(() => {
    DOM.splash.classList.add('hidden');
  }, 2200);

  // Construire les cartes de templates
  renderTemplateCards();

  // Attacher tous les événements
  bindEvents();

  // Rendu initial après disparition splash
  setTimeout(() => {
    updatePreview();
  }, 2400);
}

/* ═══════════════════════════════════════════════════
   4. RENDU DES CARTES TEMPLATES
═══════════════════════════════════════════════════ */
function renderTemplateCards() {
  DOM.templateGrid.innerHTML = TEMPLATES_CATALOG.map(t => `
    <div
      class="template-card${t.id === AppState.template ? ' active' : ''}"
      data-template="${t.id}"
      title="${t.desc}"
    >
      <div
        class="template-card__preview"
        style="background: linear-gradient(135deg, ${t.color}33, ${t.colorEnd}55)"
      >
        <span style="font-size:28px;position:relative;z-index:1">${t.emoji}</span>
      </div>
      <div class="template-card__info">
        <div class="template-card__name">${t.name}</div>
        <div class="template-card__sections">${t.sections.length} sections</div>
      </div>
      <div class="template-card__check">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
    </div>
  `).join('');

  // Mettre à jour la liste des sections
  updateSectionsList();
}

function updateSectionsList() {
  const catalog = TEMPLATES_CATALOG.find(t => t.id === AppState.template);
  if (!catalog) return;

  DOM.sectionsList.innerHTML = catalog.sections.map((s, i) => `
    <div class="section-item active">
      <div class="section-item__dot"></div>
      <span class="section-item__name">${s}</span>
      <span class="section-item__index">${String(i + 1).padStart(2, '0')}</span>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════
   5. ÉVÉNEMENTS
═══════════════════════════════════════════════════ */
function bindEvents() {

  // ── ONGLETS SIDEBAR ──
  $$('.sidebar__tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.sidebar__tab').forEach(t => t.classList.remove('active'));
      $$('.sidebar__panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = $(`tab-${tab.dataset.tab}`);
      if (panel) panel.classList.add('active');
    });
  });

  // ── TEMPLATES ──
  DOM.templateGrid.addEventListener('click', e => {
    const card = e.target.closest('.template-card');
    if (!card) return;
    AppState.template = card.dataset.template;
    $$('.template-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    updateSectionsList();
    schedulePreviewUpdate(true);
  });

  // ── COULEURS ──
  DOM.colorPrimary.addEventListener('input', e => {
    AppState.primaryColor = e.target.value;
    DOM.hexPrimary.textContent = e.target.value;
    schedulePreviewUpdate();
  });
  DOM.colorSecondary.addEventListener('input', e => {
    AppState.secondaryColor = e.target.value;
    DOM.hexSecondary.textContent = e.target.value;
    schedulePreviewUpdate();
  });
  DOM.colorAccent.addEventListener('input', e => {
    AppState.accentColor = e.target.value;
    DOM.hexAccent.textContent = e.target.value;
    schedulePreviewUpdate();
  });

  // ── POLICE ──
  DOM.fontSelect.addEventListener('change', e => {
    AppState.fontFamily = e.target.value;
    schedulePreviewUpdate();
  });

  // ── TAILLE POLICE ──
  DOM.fontSize.addEventListener('input', e => {
    AppState.fontSize = parseInt(e.target.value);
    DOM.fontSizeVal.textContent = e.target.value + 'px';
    schedulePreviewUpdate();
  });

  // ── BORDER RADIUS ──
  DOM.borderRadius.addEventListener('input', e => {
    AppState.borderRadius = parseInt(e.target.value);
    DOM.borderRadiusVal.textContent = e.target.value + 'px';
    schedulePreviewUpdate();
  });

  // ── STYLE BOUTONS ──
  $$('.style-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.style-opt').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.buttonStyle = btn.dataset.style;
      schedulePreviewUpdate();
    });
  });

  // ── ANIMATIONS ──
  DOM.animScroll.addEventListener('change', e => {
    AppState.animations = e.target.checked;
    schedulePreviewUpdate();
  });
  DOM.animHover.addEventListener('change', e => {
    AppState.hoverEffects = e.target.checked;
    schedulePreviewUpdate();
  });
  DOM.animParticles.addEventListener('change', e => {
    AppState.particles = e.target.checked;
    schedulePreviewUpdate();
  });

  // ── CONTENU ──
  const contentBindings = [
    [DOM.companyName,    'companyName',  true],
    [DOM.companySlogan,  'slogan',       false],
    [DOM.companyDesc,    'description',  false],
    [DOM.contactEmail,   'email',        false],
    [DOM.contactPhone,   'phone',        false],
    [DOM.contactAddress, 'address',      false],
    [DOM.socialInstagram,'instagram',    false],
    [DOM.socialLinkedin, 'linkedin',     false]
  ];

  contentBindings.forEach(([el, key, immediate]) => {
    if (!el) return;
    el.addEventListener('input', e => {
      AppState[key] = e.target.value;
      if (key === 'companyName') {
        DOM.projectDisplay.textContent = e.target.value || 'Mon Projet';
        DOM.previewUrl.textContent = (e.target.value || 'monsite')
          .toLowerCase().replace(/\s+/g, '-')
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '') + '.webcraft.io';
      }
      schedulePreviewUpdate(immediate);
    });
  });

  // ── VIEWPORT ──
  $$('.viewport-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.viewport-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.viewport = btn.dataset.viewport;
      applyViewport(AppState.viewport);
    });
  });

  // ── THÈME ──
  DOM.themeToggle.addEventListener('click', () => {
    AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', AppState.theme);
    showToast(AppState.theme === 'dark' ? 'Mode sombre activé' : 'Mode clair activé', 'info');
  });

  // ── REFRESH ──
  DOM.btnRefresh.addEventListener('click', () => {
    DOM.btnRefresh.classList.add('spinning');
    updatePreview();
    setTimeout(() => DOM.btnRefresh.classList.remove('spinning'), 600);
  });

  // ── EXPORT ──
  DOM.btnExport.addEventListener('click', () => openExportModal());
  DOM.btnCancelExport.addEventListener('click', () => closeExportModal());
  DOM.modalClose.addEventListener('click', () => closeExportModal());

  DOM.exportModal.addEventListener('click', e => {
    if (e.target === DOM.exportModal) closeExportModal();
  });

  DOM.exportHtmlCard.addEventListener('click', () => {
    AppState.exportFormat = 'html';
    DOM.exportHtmlCard.style.borderColor = 'var(--brand-primary)';
    DOM.exportZipCard.style.borderColor = '';
    DOM.ftCss.classList.remove('active');
    DOM.ftJs.classList.remove('active');
  });

  DOM.exportZipCard.addEventListener('click', () => {
    AppState.exportFormat = 'zip';
    DOM.exportZipCard.style.borderColor = 'var(--brand-primary)';
    DOM.exportHtmlCard.style.borderColor = '';
    DOM.ftCss.classList.add('active');
    DOM.ftJs.classList.add('active');
  });

  DOM.btnConfirmExport.addEventListener('click', () => handleExport());

  // Aperçu plein écran
  $('btn-preview-export') && $('btn-preview-export').addEventListener('click', () => {
    const html = generateCurrentHTML();
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      handleExport();
    }
    if (e.key === 'Escape') closeExportModal();
  });
}

/* ═══════════════════════════════════════════════════
   6. VIEWPORT
═══════════════════════════════════════════════════ */
const VIEWPORT_INFO = {
  desktop: { label: 'Desktop — 1440px',  w: null },
  tablet:  { label: 'Tablet — 768px',    w: 768 },
  mobile:  { label: 'Mobile — 390px',    w: 390 }
};

function applyViewport(vp) {
  DOM.viewport.setAttribute('data-viewport', vp);
  DOM.previewInfo.textContent = VIEWPORT_INFO[vp].label;
}

/* ═══════════════════════════════════════════════════
   7. GÉNÉRATION & PREVIEW
═══════════════════════════════════════════════════ */
function getConfig() {
  return {
    primaryColor:   AppState.primaryColor,
    secondaryColor: AppState.secondaryColor,
    accentColor:    AppState.accentColor,
    fontFamily:     AppState.fontFamily,
    fontSize:       AppState.fontSize,
    borderRadius:   AppState.borderRadius,
    buttonStyle:    AppState.buttonStyle,
    animations:     AppState.animations,
    hoverEffects:   AppState.hoverEffects,
    particles:      AppState.particles,
    companyName:    AppState.companyName,
    slogan:         AppState.slogan,
    description:    AppState.description,
    email:          AppState.email,
    phone:          AppState.phone,
    address:        AppState.address,
    instagram:      AppState.instagram,
    linkedin:       AppState.linkedin
  };
}

function generateCurrentHTML() {
  return generateTemplate(AppState.template, getConfig());
}

/**
 * Planifie une mise à jour avec debounce pour éviter
 * les re-rendus trop fréquents lors de la frappe.
 */
function schedulePreviewUpdate(immediate = false) {
  clearTimeout(AppState._debounceTimer);
  const delay = immediate ? 50 : 380;
  AppState._debounceTimer = setTimeout(() => updatePreview(), delay);
}

/**
 * Met à jour l'iframe avec le HTML généré.
 * Utilise srcdoc pour l'isolation CSS.
 */
function updatePreview() {
  if (AppState.isGenerating) return;
  AppState.isGenerating = true;
  showGenerating(true);

  // Micro-délai pour que l'indicateur s'affiche
  setTimeout(() => {
    try {
      const html = generateCurrentHTML();
      DOM.frame.srcdoc = html;
      applyViewport(AppState.viewport);
    } catch (err) {
      console.error('[WebCraft] Erreur génération template:', err);
      showToast('Erreur lors de la génération', 'error');
    } finally {
      AppState.isGenerating = false;
      setTimeout(() => showGenerating(false), 400);
    }
  }, 80);
}

function showGenerating(visible) {
  DOM.aiGenerating.classList.toggle('visible', visible);
}

/* ═══════════════════════════════════════════════════
   8. EXPORT
═══════════════════════════════════════════════════ */
function openExportModal() {
  DOM.exportModal.classList.add('open');
  // Activer ZIP par défaut
  DOM.ftCss.classList.add('active');
  DOM.ftJs.classList.add('active');
}

function closeExportModal() {
  DOM.exportModal.classList.remove('open');
}

async function handleExport() {
  const html = generateCurrentHTML();
  const name = AppState.companyName || 'Mon Site';

  DOM.btnConfirmExport.disabled = true;
  DOM.btnConfirmExport.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spinning">
      <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>
    Export en cours…
  `;

  try {
    if (AppState.exportFormat === 'zip') {
      await ExportManager.exportZIP(html, name);
      showToast('Archive ZIP téléchargée avec succès !', 'success');
    } else {
      ExportManager.exportHTML(html, name);
      showToast('Fichier HTML téléchargé !', 'success');
    }
    closeExportModal();
  } catch (err) {
    console.error('[WebCraft] Erreur export:', err);
    showToast('Erreur lors de l\'export. Réessayez.', 'error');
  } finally {
    DOM.btnConfirmExport.disabled = false;
    DOM.btnConfirmExport.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
      Télécharger
    `;
  }
}

/* ═══════════════════════════════════════════════════
   9. TOAST NOTIFICATIONS
═══════════════════════════════════════════════════ */
const TOAST_ICONS = {
  success: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  error:   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  info:    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
};

function showToast(message, type = 'info', duration = 3500) {
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <div class="toast__icon">${TOAST_ICONS[type] || TOAST_ICONS.info}</div>
    <span class="toast__msg">${message}</span>
  `;
  DOM.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ═══════════════════════════════════════════════════
   10. DÉMARRAGE
═══════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  init();

  // Toast de bienvenue
  setTimeout(() => {
    showToast('Bienvenue dans WebCraft Studio 🎉', 'success', 4000);
  }, 2600);
});
