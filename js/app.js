/* ==========================================================================
   TOPP SYNERGY CONSORTIUM LTD - INTERACTIVE APPLICATION ENGINE (VANILLA JS)
   1. Multi-Page Hash SPA Router (All Pages Inside index.html)
   2. Orbital Logo Rotation & Periodic Synergy Convergence Glow Controller
   3. Scroll-Reveal Section Loader (Sections Appear Only When Reached)
   4. Fast KPI Counter Triggered When Reaching Hero Metrics in Viewport
   5. Interactive Cross-Sector Value & Efficiency Simulator
   6. Practice Area Category Filter & Executive Briefing Modal
   7. Virtual Consultation Form Validation & Instant Confirmation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. MULTI-PAGE SPA ROUTING ENGINE
     ------------------------------------------------------------------------ */
  const pages = document.querySelectorAll('.spa-page');
  const navLinks = document.querySelectorAll('.nav-link');
  const routeTriggers = document.querySelectorAll('[data-route]');
  const primaryNav = document.getElementById('primaryNav');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');

  function revealSectionsInView() {
    const activePage = document.querySelector('.spa-page.active');
    if (!activePage) return;

    const revealEls = activePage.querySelectorAll('.scroll-reveal');
    const triggerBottom = window.innerHeight * 0.94;

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add('is-revealed');
      }
    });

    const footer = document.querySelector('.site-footer');
    if (footer && footer.getBoundingClientRect().top <= triggerBottom) {
      footer.classList.add('is-revealed');
    }
  }

  function navigateTo(routeName, pushHash = true) {
    const validRoutes = ['home', 'about', 'services', 'insights', 'contact'];
    const targetRoute = validRoutes.includes(routeName) ? routeName : 'home';

    pages.forEach((section) => {
      const isMatch = section.dataset.page === targetRoute;
      section.classList.toggle('active', isMatch);
      if (isMatch) {
        // Reset scroll-reveal elements on newly opened page so they appear as scrolled to
        section.querySelectorAll('.scroll-reveal').forEach((el) => {
          el.classList.remove('is-revealed');
        });
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.route === targetRoute);
    });

    if (primaryNav && primaryNav.classList.contains('open')) {
      primaryNav.classList.remove('open');
      mobileMenuToggle?.setAttribute('aria-expanded', 'false');
    }

    if (pushHash && window.location.hash !== `#${targetRoute}`) {
      history.pushState(null, '', `#${targetRoute}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(revealSectionsInView, 80);
  }

  routeTriggers.forEach((el) => {
    el.addEventListener('click', (e) => {
      const route = el.dataset.route;
      if (route) {
        e.preventDefault();
        navigateTo(route, true);
      }
    });
  });

  window.addEventListener('hashchange', () => {
    const hashRoute = window.location.hash.replace('#', '').trim();
    navigateTo(hashRoute || 'home', false);
  });

  const initialHash = window.location.hash.replace('#', '').trim();
  if (initialHash) {
    navigateTo(initialHash, false);
  }

  mobileMenuToggle?.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 24) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
    revealSectionsInView();
    checkMetricsCounterInView();
  }, { passive: true });

  window.addEventListener('resize', revealSectionsInView, { passive: true });

  /* ------------------------------------------------------------------------
     2. ORBITAL LOGO ROTATION & PERIODIC SYNERGY CONVERGENCE GLOW
     ------------------------------------------------------------------------ */
  const heroLogoOrb = document.getElementById('heroLogoOrb');
  const navLogoOrb = document.getElementById('navLogoOrb');

  let isConverging = false;

  function triggerSynergyConvergence() {
    if (isConverging) return;
    isConverging = true;

    heroLogoOrb?.classList.add('converged');
    navLogoOrb?.classList.add('converged');

    setTimeout(() => {
      heroLogoOrb?.classList.remove('converged');
      navLogoOrb?.classList.remove('converged');
      isConverging = false;
    }, 2400);
  }

  // Periodic orbital convergence every 7.5 seconds
  setInterval(triggerSynergyConvergence, 7500);
  setTimeout(triggerSynergyConvergence, 1800);
  heroLogoOrb?.addEventListener('click', triggerSynergyConvergence);

  /* ------------------------------------------------------------------------
     3. FAST KPI COUNTER WHEN REACHING HERO METRICS SECTION
     ------------------------------------------------------------------------ */
  const heroMetricsBar = document.getElementById('heroMetricsBar');
  const metricNumbers = document.querySelectorAll('.metric-number');
  let hasCountedMetrics = false;

  function animateFastCounter(el) {
    const target = parseInt(el.dataset.target || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 550; // Fast count in ms
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Fast ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(eased * target);
      el.textContent = `${currentVal}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  function checkMetricsCounterInView() {
    if (hasCountedMetrics || !heroMetricsBar) return;
    const activePage = document.querySelector('.spa-page.active');
    if (!activePage || activePage.dataset.page !== 'home') return;

    const rect = heroMetricsBar.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      hasCountedMetrics = true;
      metricNumbers.forEach((numEl) => animateFastCounter(numEl));
    }
  }

  // Initial reveal & counter check on load
  revealSectionsInView();
  checkMetricsCounterInView();

  /* ------------------------------------------------------------------------
     4. INTERACTIVE SYNERGY VALUE & EFFICIENCY SIMULATOR (HOME)
     ------------------------------------------------------------------------ */
  const simSector = document.getElementById('simSector');
  const simScale = document.getElementById('simScale');
  const simScaleVal = document.getElementById('simScaleVal');
  const urgencyButtons = document.querySelectorAll('.pill-choice');

  const simHeadline = document.getElementById('simHeadline');
  const simSummary = document.getElementById('simSummary');
  const simGain = document.getElementById('simGain');
  const simTimeline = document.getElementById('simTimeline');
  const simScore = document.getElementById('simScore');

  let selectedUrgency = 'standard';

  const sectorModels = {
    training: {
      headline: 'Faster Workforce Competency & Leadership Readiness',
      summary:
        'Deploying modular virtual training cohorts with automated competency diagnostics reduces onboarding drag while raising cross-functional execution.',
      baseGain: 32,
      baseWeeks: 8
    },
    study: {
      headline: 'Accelerated International Admissions & Visa Approval Rate',
      summary:
        'Structured university matching, merit scholarship positioning, and compliance audits streamline global student and executive placements.',
      baseGain: 44,
      baseWeeks: 10
    },
    logistics: {
      headline: 'Cross-Border Freight Cost & Transit Delay Reduction',
      summary:
        'Digital corridor modeling, carrier benchmarking, and customs playbook engineering eliminate port bottlenecks and inventory holding waste.',
      baseGain: 29,
      baseWeeks: 9
    },
    hospitality: {
      headline: 'Guest Satisfaction Lift & F&B Operating Margin Expansion',
      summary:
        'Pre-opening service SOPs, culinary procurement controls, and digital guest workflows elevate RevPAR and repeat patronage.',
      baseGain: 27,
      baseWeeks: 6
    },
    agribusiness: {
      headline: 'Post-Harvest Loss Reduction & Export Off-Taker Readiness',
      summary:
        'Bankable feasibility modeling, cold-chain integration, and phytosanitary traceability unlock high-margin international agro-trade.',
      baseGain: 38,
      baseWeeks: 12
    }
  };

  function updateSimulator() {
    if (!simSector || !simScale) return;
    const sectorKey = simSector.value;
    const scale = parseInt(simScale.value, 10);
    const model = sectorModels[sectorKey] || sectorModels.training;

    if (simScaleVal) simScaleVal.textContent = String(scale);

    const scaleBonus = Math.min(14, Math.round(scale / 45));
    const urgencyFactor = selectedUrgency === 'accelerated' ? 0.55 : 1;
    const finalGain = model.baseGain + scaleBonus;
    const finalWeeks = Math.max(3, Math.round(model.baseWeeks * urgencyFactor));
    const synergyIndex = Math.min(9.9, (8.8 + scale / 450)).toFixed(1);

    if (simHeadline) simHeadline.textContent = `+${finalGain}% ${model.headline}`;
    if (simSummary) simSummary.textContent = model.summary;
    if (simGain) simGain.textContent = `+${finalGain}%`;
    if (simTimeline) simTimeline.textContent = `${finalWeeks} Weeks`;
    if (simScore) simScore.textContent = `${synergyIndex} / 10`;
  }

  simSector?.addEventListener('change', updateSimulator);
  simScale?.addEventListener('input', updateSimulator);

  urgencyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      urgencyButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedUrgency = btn.dataset.urgency || 'standard';
      updateSimulator();
    });
  });

  updateSimulator();

  /* ------------------------------------------------------------------------
     5. PRACTICE AREAS INTERACTIVE FILTER (SERVICES PAGE)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-row-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      serviceCards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden-item', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. EXECUTIVE BRIEFING & CASE STUDY MODAL READER
     ------------------------------------------------------------------------ */
  const articleModal = document.getElementById('articleModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConsultCta = document.getElementById('modalConsultCta');

  const articlesData = {
    convergence: {
      category: '2026 CONSORTIUM WHITEPAPER',
      title: 'The Convergence Economy: Integrating Agro-Logistics, Hospitality Supply & Global Talent',
      paragraphs: [
        'Traditional consulting treats workforce training, supply chain logistics, hospitality operations, and agribusiness as disconnected domains. In reality, value creation across emerging and global markets happens at their intersection.',
        'Through our digital-first advisory model, Topp Synergy Consortium Ltd synchronizes cloud-based competency training with real-time freight corridor analytics and export quality governance—reducing multi-vendor friction by up to 41%.',
        'Organizations adopting integrated multi-sector roadmaps consistently outperform single-vertical peers in capital efficiency, cross-border compliance, and leadership retention.'
      ]
    },
    agro: {
      category: 'CASE STUDY • AGRIBUSINESS & LOGISTICS',
      title: 'Reducing Post-Harvest Export Losses by 38% for a West African Agro-Cooperative',
      paragraphs: [
        'Challenge: A 1,400-member horticultural and grain cooperative faced recurring border rejections and cold-chain spoilage along regional export corridors.',
        'Intervention: Topp Synergy deployed a virtual agronomy and grading academy alongside a redesigned refrigerated dispatch schedule and digital customs documentation checklist.',
        'Outcome: Within two harvest cycles, post-harvest spoilage fell by 38% and the cooperative secured three multi-year European off-taker contracts.'
      ]
    },
    study: {
      category: 'CASE STUDY • STUDY ABROAD & TRAINING',
      title: '96% Visa & Admission Success Across 420+ Postgraduate Scholars',
      paragraphs: [
        'Challenge: High-potential STEM and management applicants struggled with fragmented university selection, weak research statements, and inconsistent financial documentation.',
        'Intervention: Our Digital Admissions Desk instituted a 5-stage virtual review protocol pairing academic statement coaching with strict embassy compliance verification and pre-departure orientation.',
        'Outcome: 96% first-attempt visa approval across UK, Canadian, and European partner institutions, with over $1.8M in cumulative merit scholarships awarded.'
      ]
    },
    hospitality: {
      category: 'CASE STUDY • HOSPITALITY OPERATIONS',
      title: 'Turnaround Blueprint: Raising Boutique Hotel Net Operating Margin by 22%',
      paragraphs: [
        'Challenge: A 65-key urban hospitality group experienced high food-and-beverage wastage, inconsistent front-desk service scores, and manual procurement leakage.',
        'Intervention: Topp Synergy executed a remote operational audit, rolled out standardized culinary yield recipes, and trained 90 staff members via interactive virtual hospitality sprints.',
        'Outcome: Net operating margin expanded by 22% within six months while average guest satisfaction ratings climbed from 3.9 to 4.8 stars.'
      ]
    }
  };

  document.querySelectorAll('.open-article-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.article;
      const article = articlesData[key];
      if (!article || !articleModal) return;

      if (modalCategory) modalCategory.textContent = article.category;
      if (modalTitle) modalTitle.textContent = article.title;
      if (modalBody) {
        modalBody.innerHTML = article.paragraphs.map((p) => `<p>${p}</p>`).join('');
      }
      articleModal.classList.add('open');
      articleModal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    articleModal?.classList.remove('open');
    articleModal?.setAttribute('aria-hidden', 'true');
  }

  closeModalBtn?.addEventListener('click', closeModal);
  modalConsultCta?.addEventListener('click', closeModal);
  articleModal?.addEventListener('click', (e) => {
    if (e.target === articleModal) closeModal();
  });

  /* ------------------------------------------------------------------------
     7. VIRTUAL CONSULTATION FORM SUBMISSION HANDLER
     ------------------------------------------------------------------------ */
  const consultationForm = document.getElementById('consultationForm');
  const formFeedback = document.getElementById('formFeedback');

  consultationForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('fullName')?.value.trim();
    const emailAddress = document.getElementById('emailAddress')?.value.trim();
    const practiceArea = document.getElementById('practiceArea')?.value;
    const projectBrief = document.getElementById('projectBrief')?.value.trim();

    if (!fullName || !emailAddress || !practiceArea || !projectBrief) {
      if (formFeedback) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please complete all required fields (*) so we can assign the right Senior Practice Partner.';
      }
      return;
    }

    const refCode = `TSC-${Math.floor(100000 + Math.random() * 900000)}`;
    if (formFeedback) {
      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `
        <strong>Advisory Dossier Registered (${refCode})</strong><br />
        Thank you, ${fullName}. Our <em>${practiceArea}</em> desk has queued your brief and will dispatch a virtual meeting link to <strong>${emailAddress}</strong> within 24 hours.
      `;
    }

    triggerSynergyConvergence();
    consultationForm.reset();
  });
});
