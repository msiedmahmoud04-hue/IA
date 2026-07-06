/**
 * Logique applicative de AvenirSup - Portail d'Orientation
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialisation de la base de données
  const data = OrientationData;
  if (!data) {
    console.error("Base de données introuvable !");
    return;
  }

  // Éléments du DOM
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.page-section');
  const sidebar = document.getElementById('sidebar');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const mainContent = document.querySelector('.main-content');

  /* ==========================================================================
     GESTION DES LANGUES (I18N)
     ========================================================================== */
  function applyLanguage() {
    const lang = I18n.currentLang;
    const dir = I18n.getDir();

    // Appliquer la direction RTL/LTR au document HTML
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);

    // Mettre à jour les boutons actifs du sélecteur de langue
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Mettre à jour tous les éléments avec data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = I18n.t(key);
      if (el.tagName === 'INPUT') {
        el.placeholder = translation;
      } else if (el.tagName === 'OPTION') {
        el.textContent = translation;
      } else {
        el.textContent = translation;
      }
    });

    // Mettre à jour le title du document
    document.title = lang === 'ar'
      ? 'AvenirSup - دليل التوجيه بعد البكالوريا'
      : lang === 'en'
      ? 'AvenirSup - Post-Bac Orientation Guide & ISCAE Planner'
      : 'AvenirSup - Guide d’Orientation Post-Bac & Spécialisation ISCAE';

    // Redéclencher le rendu complet de toutes les sections
    initDashboard();
    filterSchools();
    initComparator();
    initIscaePlanner();

    // Réinitialiser le simulateur (vider les résultats précédents)
    const resultPanel = document.getElementById('simulatorResultPanel');
    if (resultPanel) {
      resultPanel.innerHTML = `
        <div class="simulator-placeholder glass">
          <i class="fa-solid fa-chart-line"></i>
          <h3>${I18n.t('sim_placeholder_title')}</h3>
          <p>${I18n.t('sim_placeholder_desc')}</p>
        </div>
      `;
    }

    // Mettre à jour les éléments du simulateur
    const simTitle = document.querySelector('#simulator .title-area h1');
    if (simTitle) simTitle.textContent = I18n.t('sim_title');
    const simSubtitle = document.querySelector('#simulator .title-area p');
    if (simSubtitle) simSubtitle.textContent = I18n.t('sim_subtitle');
    const simFormTitle = document.querySelector('#simulator .simulator-form-panel h2');
    if (simFormTitle) simFormTitle.textContent = I18n.t('sim_form_title');
    const simBacLabel = document.querySelector('label[for="bacType"]');
    if (simBacLabel) simBacLabel.textContent = I18n.t('sim_bac_type_label');
    const simGradeLabel = document.querySelector('label[for="bacGrade"]');
    if (simGradeLabel) simGradeLabel.textContent = I18n.t('sim_grade_label');
    const simGradeNote = document.querySelector('.simulator-form-panel .form-group p');
    if (simGradeNote) simGradeNote.textContent = I18n.t('sim_grade_note');
    const simBtn = document.getElementById('simulateBtn');
    if (simBtn) simBtn.textContent = I18n.t('sim_btn');
    const bacGradeEl = document.getElementById('bacGrade');
    if (bacGradeEl) bacGradeEl.placeholder = I18n.t('sim_grade_placeholder');
    // Mettre à jour les options de type de bac
    const bacTypeEl = document.getElementById('bacType');
    if (bacTypeEl) {
      bacTypeEl.options[0].text = I18n.t('sim_bac_eco');
      bacTypeEl.options[1].text = I18n.t('sim_bac_maths');
      bacTypeEl.options[2].text = I18n.t('sim_bac_pc');
      bacTypeEl.options[3].text = I18n.t('sim_bac_lettres');
      bacTypeEl.options[4].text = I18n.t('sim_bac_autre');
    }
    // Mettre à jour les filtres
    const searchInput = document.getElementById('schoolSearchInput');
    if (searchInput) searchInput.placeholder = I18n.t('search_placeholder');
    const filterCountry = document.getElementById('filterCountry');
    if (filterCountry) {
      filterCountry.options[0].text = I18n.t('filter_all_countries');
    }
    const filterSector = document.getElementById('filterSector');
    if (filterSector) {
      filterSector.options[0].text = I18n.t('filter_all_sectors');
      filterSector.options[1].text = I18n.t('filter_sector_public');
      filterSector.options[2].text = I18n.t('filter_sector_prive');
    }
    const filterRating = document.getElementById('filterRating');
    if (filterRating) {
      filterRating.options[0].text = I18n.t('filter_all_ratings');
      filterRating.options[1].text = I18n.t('rating_excellent');
      filterRating.options[2].text = I18n.t('rating_tres_bonne');
      filterRating.options[3].text = I18n.t('rating_bonne');
    }
    // Comparator table
    const compTableTitle = document.querySelector('#comparator .dash-panel h2');
    if (compTableTitle) compTableTitle.innerHTML = `<i class="fa-solid fa-table-list"></i> ${I18n.t('comp_table_title')}`;
    const compHeaders = document.querySelectorAll('.comparison-table th');
    if (compHeaders.length >= 3) {
      compHeaders[0].textContent = I18n.t('comp_col_criteria');
      compHeaders[1].textContent = I18n.t('comp_col_public');
      compHeaders[2].textContent = I18n.t('comp_col_prive');
    }
    const compRows = document.querySelectorAll('.comparison-table tbody tr');
    const rowKeys = ['comp_row1','comp_row2','comp_row3','comp_row4','comp_row5'];
    const pubKeys = ['comp_row1_pub','comp_row2_pub','comp_row3_pub','comp_row4_pub','comp_row5_pub'];
    const priKeys = ['comp_row1_pri','comp_row2_pri','comp_row3_pri','comp_row4_pri','comp_row5_pri'];
    compRows.forEach((row, i) => {
      const cells = row.querySelectorAll('td');
      if (cells.length >= 3) {
        cells[0].innerHTML = `<strong>${I18n.t(rowKeys[i])}</strong>`;
        cells[1].textContent = I18n.t(pubKeys[i]);
        cells[2].textContent = I18n.t(priKeys[i]);
      }
    });

    // Mettre à jour le header accent badge
    const headerAccents = document.querySelectorAll('.header-accent');
    headerAccents.forEach(el => {
      el.innerHTML = `<i class="fa-solid fa-star"></i> ${I18n.t('header_accent')}`;
    });

    // Page headers
    const explorerH1 = document.querySelector('#explorer .title-area h1');
    const explorerP = document.querySelector('#explorer .title-area p');
    if (explorerH1) explorerH1.textContent = I18n.t('explorer_title');
    if (explorerP) explorerP.textContent = I18n.t('explorer_subtitle');

    const compH1 = document.querySelector('#comparator .title-area h1');
    const compP = document.querySelector('#comparator .title-area p');
    if (compH1) compH1.textContent = I18n.t('comp_title');
    if (compP) compP.textContent = I18n.t('comp_subtitle');

    const iscaeH1 = document.querySelector('#iscae-planner .title-area h1');
    const iscaeP = document.querySelector('#iscae-planner .title-area p');
    if (iscaeH1) iscaeH1.textContent = I18n.t('iscae_title');
    if (iscaeP) iscaeP.textContent = I18n.t('iscae_subtitle');
  }

  // Initialiser le sélecteur de langue
  function initLangSwitcher() {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        I18n.setLang(lang);
        applyLanguage();
      });
    });
    // Marquer le bouton actif selon la langue sauvegardée
    langBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === I18n.currentLang);
    });
  }

  /* ==========================================================================
     ROUTAGE ET MENUS (TABS NAVIGATION)
     ========================================================================== */
  function switchTab(targetId) {
    // Désactiver tous les boutons de navigation et sections
    navButtons.forEach(btn => btn.classList.remove('active'));
    sections.forEach(sec => sec.classList.remove('active'));

    // Activer la section cible
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.classList.add('active');
    }

    // Activer le bouton de navigation correspondant
    const activeBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
    if (activeBtn) {
      activeBtn.classList.add('active');
    }

    // Fermer la sidebar sur mobile après sélection
    if (sidebar.classList.contains('active')) {
      sidebar.classList.remove('active');
    }

    // Remonter le scroll en haut de page
    mainContent.scrollTop = 0;
  }

  // Écouteurs de clic sur la navigation
  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-target');
      switchTab(target);
    });
  });

  // Bouton de menu mobile
  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('active');
    });
  }

  // Fermer la sidebar si on clique à l'extérieur de celle-ci sur mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
      if (!sidebar.contains(e.target) && e.target !== menuToggleBtn && !menuToggleBtn.contains(e.target)) {
        sidebar.classList.remove('active');
      }
    }
  });

  // Raccourci vers le planneur ISCAE depuis le Tableau de bord
  const toIscaeBtn = document.getElementById('toIscaePlannerBtn');
  if (toIscaeBtn) {
    toIscaeBtn.addEventListener('click', () => {
      switchTab('iscae-planner');
    });
  }

  /* ==========================================================================
     ONGLET 1: TABLEAU DE BORD (DASHBOARD)
     ========================================================================== */
  function initDashboard() {
    // Mettre à jour le nombre d'écoles
    const schoolsCountEl = document.getElementById('stat-schools-count');
    if (schoolsCountEl) {
      schoolsCountEl.textContent = data.schools.length;
    }

    // Injecter les spécialités
    const specialtiesContainer = document.getElementById('specialtiesContainer');
    if (specialtiesContainer) {
      specialtiesContainer.innerHTML = '';
      
      data.specialties.forEach(spec => {
        const isRec = spec.status === 'recommandee_user';
        const recBadge = isRec ? `<span class="iscae-shortcut-badge" style="margin-bottom:0; background:var(--color-gold); font-size:0.65rem;">${I18n.t('spec_target_badge')}</span>` : '';
        
        const specItem = document.createElement('div');
        specItem.className = `specialty-item ${isRec ? 'recommended' : ''}`;
        specItem.innerHTML = `
          <div class="specialty-header">
            <span class="specialty-name">${spec.domain}</span>
            <div style="display:flex; align-items:center; gap:0.5rem;">
              ${recBadge}
              <span class="specialty-duration">${spec.duration}</span>
            </div>
          </div>
          <p class="specialty-desc">${spec.description}</p>
          <div class="specialty-meta">
            <span><i class="fa-solid fa-brain"></i> ${I18n.t('spec_difficulty')} : ${spec.difficulty}</span>
            <span><i class="fa-solid fa-square-root-variable"></i> ${I18n.t('spec_math')} : ${spec.mathRequirement}</span>
            <span><i class="fa-solid fa-wallet"></i> ${I18n.t('spec_salaries')} : ${spec.salaries}</span>
          </div>
        `;
        specialtiesContainer.appendChild(specItem);
      });
    }
  }

  /* ==========================================================================
     ONGLET 2: EXPLORATEUR D'ÉCOLES
     ========================================================================== */
  const schoolGrid = document.getElementById('schoolGrid');
  const searchInput = document.getElementById('schoolSearchInput');
  const filterCountry = document.getElementById('filterCountry');
  const filterSector = document.getElementById('filterSector');
  const filterRating = document.getElementById('filterRating');

  function renderSchools(schoolsList) {
    if (!schoolGrid) return;
    schoolGrid.innerHTML = '';

    if (schoolsList.length === 0) {
      schoolGrid.innerHTML = `
        <div class="simulator-placeholder glass" style="grid-column: 1 / -1; width: 100%;">
          <i class="fa-solid fa-circle-exclamation" style="font-size: 2.5rem;"></i>
          <h3>${I18n.t('no_results_title')}</h3>
          <p>${I18n.t('no_results_desc')}</p>
        </div>
      `;
      return;
    }

    schoolsList.forEach(school => {
      const card = document.createElement('div');
      card.className = 'school-card glass';
      
      const ratingLabel = school.rating === 'excellent' ? I18n.t('rating_excellent') : (school.rating === 'tres_bonne' ? I18n.t('rating_tres_bonne') : I18n.t('rating_bonne'));
      const sectorLabel = school.sector === 'public' ? I18n.t('filter_sector_public') : I18n.t('filter_sector_prive');
      const sectorIcon = school.sector === 'public' ? '<i class="fa-solid fa-building-columns"></i>' : '<i class="fa-solid fa-graduation-cap"></i>';

      card.innerHTML = `
        <div class="school-badge-area">
          <span class="school-rating-badge ${school.rating}">${ratingLabel}</span>
          <span class="school-sector-tag">${sectorIcon} ${sectorLabel}</span>
        </div>
        <div class="school-identity">
          <div class="school-logo-placeholder">${school.logo}</div>
          <div class="school-name-wrap">
            <h3 class="school-card-name">${school.shortName}</h3>
            <p class="school-card-location"><i class="fa-solid fa-location-dot"></i> ${school.city}, ${school.country}</p>
          </div>
        </div>
        <p class="school-card-desc">${school.description.substring(0, 125)}...</p>
        <div class="school-card-details">
          <div class="school-detail-row">
            <span class="school-detail-label">${I18n.t('school_label_admission')}</span>
            <span class="school-detail-val">${school.admissionType.substring(0, 25)}...</span>
          </div>
          <div class="school-detail-row">
            <span class="school-detail-label">${I18n.t('school_label_fees')}</span>
            <span class="school-detail-val">${school.fees.substring(0, 25)}...</span>
          </div>
        </div>
        <div class="school-card-actions">
          <button class="school-card-btn primary details-btn" data-id="${school.id}">${I18n.t('school_btn_details')}</button>
          <a href="${school.website}" target="_blank" class="school-card-btn secondary"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${I18n.t('school_btn_website')}</a>
        </div>
      `;
      
      schoolGrid.appendChild(card);
    });

    // Attacher les événements sur les boutons de détails
    document.querySelectorAll('.details-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const schoolId = btn.getAttribute('data-id');
        openSchoolModal(schoolId);
      });
    });
  }

  function filterSchools() {
    const query = searchInput.value.toLowerCase().trim();
    const country = filterCountry.value;
    const sector = filterSector.value;
    const rating = filterRating.value;

    const filtered = data.schools.filter(school => {
      const matchesSearch = school.name.toLowerCase().includes(query) || 
                            school.shortName.toLowerCase().includes(query) || 
                            school.city.toLowerCase().includes(query) || 
                            school.specialties.some(s => s.toLowerCase().includes(query));
      
      const matchesCountry = country === 'all' || school.country === country;
      const matchesSector = sector === 'all' || school.sector === sector;
      const matchesRating = rating === 'all' || school.rating === rating;

      return matchesSearch && matchesCountry && matchesSector && matchesRating;
    });

    renderSchools(filtered);
  }

  // Attacher les filtres
  if (searchInput) searchInput.addEventListener('input', filterSchools);
  if (filterCountry) filterCountry.addEventListener('change', filterSchools);
  if (filterSector) filterSector.addEventListener('change', filterSchools);
  if (filterRating) filterRating.addEventListener('change', filterSchools);


  /* ==========================================================================
     MODALE DÉTAILS ÉCOLE
     ========================================================================== */
  const modalOverlay = document.getElementById('schoolModalOverlay');
  const modalBodyContent = document.getElementById('modalBodyContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openSchoolModal(schoolId) {
    const school = data.schools.find(s => s.id === schoolId);
    if (!school || !modalBodyContent || !modalOverlay) return;

    const sectorText = school.sector === 'public' ? I18n.t('modal_sector_public') : I18n.t('modal_sector_prive');
    
    // Remplir les spécialités sous forme de pilules
    let specialtiesHtml = '';
    school.specialties.forEach(spec => {
      specialtiesHtml += `<span class="pill-item">${spec}</span>`;
    });

    // Remplir les débouchés professionnels
    let careersHtml = '';
    school.careers.forEach(car => {
      careersHtml += `<span class="pill-item">${car}</span>`;
    });

    modalBodyContent.innerHTML = `
      <div class="modal-header">
        <div class="modal-logo">${school.logo}</div>
        <div class="modal-title">
          <h2>${school.name}</h2>
          <div class="modal-meta-info">
            <span><i class="fa-solid fa-location-dot"></i> ${school.city}, ${school.country}</span>
            <span><i class="fa-solid fa-building-columns"></i> ${sectorText}</span>
          </div>
        </div>
      </div>
      
      <div class="modal-desc">
        ${school.description}
      </div>

      <div class="modal-section">
        <h3>${I18n.t('modal_specialties')}</h3>
        <div class="pill-list">
          ${specialtiesHtml}
        </div>
      </div>

      <div class="modal-section">
        <h3>${I18n.t('modal_admission')}</h3>
        <div class="modal-section-grid">
          <div class="modal-info-block">
            <h4>${I18n.t('modal_admission_type')}</h4>
            <p>${school.admissionType}</p>
          </div>
          <div class="modal-info-block">
            <h4>${I18n.t('modal_grade')}</h4>
            <p>${school.minGrade >= 19 ? I18n.t('modal_grade_very_high') : school.minGrade + ' ' + I18n.t('modal_grade_suffix')}</p>
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h3>${I18n.t('modal_fees_title')}</h3>
        <div class="modal-section-grid">
          <div class="modal-info-block">
            <h4>${I18n.t('modal_fees')}</h4>
            <p>${school.fees}</p>
          </div>
          <div class="modal-info-block">
            <h4>${I18n.t('modal_scholarships')}</h4>
            <p>${school.scholarships}</p>
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h3>${I18n.t('modal_careers')}</h3>
        <div class="pill-list">
          ${careersHtml}
        </div>
      </div>

      <div class="modal-footer">
        <a href="${school.website}" target="_blank" class="school-card-btn primary" style="max-width:250px; text-decoration:none; text-align:center;">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> ${I18n.t('modal_visit')}
        </a>
      </div>
    `;

    modalOverlay.classList.add('active');
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }


  /* ==========================================================================
     ONGLET 3: SIMULATEUR D'ADMISSIBILITY
     ========================================================================== */
  const simulateBtn = document.getElementById('simulateBtn');
  const bacGradeInput = document.getElementById('bacGrade');
  const bacTypeSelect = document.getElementById('bacType');
  const resultPanel = document.getElementById('simulatorResultPanel');

  // NOTE: simulateBtn listener is now managed in init() to avoid duplication after i18n refactor

  function calculateAdmission(grade, bacType) {
    // Calcul de la jauge (440 = périmètre du cercle SVG)
    const percent = grade / 20;
    const strokeDashoffset = 440 - (440 * percent);

    // Détermination du feedback textuel
    let feedbackColor = 'var(--color-teal-light)';
    let feedbackText = '';
    let feedbackTitle = '';

    if (grade >= 17.5) {
      feedbackColor = 'var(--color-success)';
      feedbackTitle = I18n.t('sim_feedback_excellent_title');
      feedbackText = I18n.t('sim_feedback_excellent');
    } else if (grade >= 15.0) {
      feedbackColor = 'var(--color-success)';
      feedbackTitle = I18n.t('sim_feedback_very_good_title');
      feedbackText = I18n.t('sim_feedback_very_good');
    } else if (grade >= 12.0) {
      feedbackColor = 'var(--color-warning)';
      feedbackTitle = I18n.t('sim_feedback_good_title');
      feedbackText = I18n.t('sim_feedback_good');
    } else {
      feedbackColor = 'var(--color-danger)';
      feedbackTitle = I18n.t('sim_feedback_low_title');
      feedbackText = I18n.t('sim_feedback_low');
    }

    // Filtrer les écoles admissibles
    // Un candidat est éligible si sa note est >= minGrade - 1.0 (fluctuations possibles)
    const eligibleSchools = data.schools.map(school => {
      // Ajuster le seuil selon la filière du bac
      let threshold = school.minGrade;
      
      // Ajustement : si le candidat a un bac sciences maths, on applique une légère pondération positive
      if (bacType === 'sciences_maths' && school.sector === 'public') {
        threshold -= 0.5; // Seuils légèrement réduits pour les SM car les notes y sont plus difficiles à obtenir
      }
      
      const diff = grade - threshold;
      let probability = '';
      
      if (diff >= 0.5) {
        probability = 'high';
      } else if (diff >= -0.5) {
        probability = 'medium';
      } else if (diff >= -1.0) {
        probability = 'low';
      } else {
        probability = 'none';
      }

      return {
        school,
        probability,
        effectiveThreshold: threshold
      };
    }).filter(item => item.probability !== 'none');

    // Générer le HTML de la liste des écoles admissibles
    let schoolsListHtml = '';
    
    if (eligibleSchools.length === 0) {
      schoolsListHtml = `
        <div style="font-size:0.9rem; color:var(--color-text-muted); text-align:center; padding:1.5rem;">
          ${I18n.t('sim_no_schools')}
        </div>
      `;
    } else {
      // Trier par note seuil décroissante
      eligibleSchools.sort((a, b) => b.school.minGrade - a.school.minGrade);

      eligibleSchools.forEach(item => {
        const probLabel = item.probability === 'high' ? I18n.t('sim_high') : (item.probability === 'medium' ? I18n.t('sim_medium') : I18n.t('sim_low'));
        const probClass = `prob-${item.probability}`;
        
        schoolsListHtml += `
          <div class="eligible-item">
            <div class="eligible-item-info">
              <div class="eligible-item-logo">${item.school.logo}</div>
              <div>
                <div class="eligible-item-name">${item.school.shortName}</div>
                <div class="eligible-item-threshold">${I18n.t('sim_threshold')} : ${item.school.minGrade}/20 | ${item.school.city}</div>
              </div>
            </div>
            <div class="probability-indicator ${probClass}">
              <span class="probability-dot"></span>
              <span>${I18n.t('sim_chances')} : ${probLabel}</span>
            </div>
          </div>
        `;
      });
    }

    // Mettre à jour le panneau de résultats
    resultPanel.innerHTML = `
      <!-- Jauge -->
      <div class="gauge-card glass">
        <h3 class="gauge-title">${I18n.t('sim_gauge_title')}</h3>
        <div class="gauge-circle-container">
          <svg class="gauge-svg">
            <circle class="gauge-bg-circle" cx="80" cy="80" r="70"></circle>
            <circle class="gauge-progress-circle" id="gaugeProgress" cx="80" cy="80" r="70" 
                    style="stroke: ${feedbackColor}; stroke-dashoffset: ${strokeDashoffset};"></circle>
          </svg>
          <div class="gauge-value">
            <span class="gauge-num">${grade.toFixed(2)}</span>
            <span class="gauge-max">/ 20</span>
          </div>
        </div>
        <div class="gauge-feedback" style="color: ${feedbackColor}">${feedbackTitle}</div>
        <div class="gauge-text">${feedbackText}</div>
      </div>

      <!-- Liste des écoles -->
      <div class="eligible-list-card glass">
        <h3><i class="fa-solid fa-graduation-cap" style="color:var(--color-teal-light);"></i> ${I18n.t('sim_eligible_title')}</h3>
        <div class="eligible-schools-container">
          ${schoolsListHtml}
        </div>
      </div>
    `;
  }


  /* ==========================================================================
     ONGLET 4: COMPARATEUR PUBLIC / PRIVÉ
     ========================================================================== */
  function initComparator() {
    const compLayout = document.getElementById('comparisonLayout');
    if (!compLayout) return;

    const comp = data.comparison;
    compLayout.innerHTML = `
      <!-- Enseignement Public -->
      <div class="comparison-panel public glass">
        <h3 class="comparison-title"><i class="fa-solid fa-building-columns"></i> ${comp.public.title}</h3>
        <div class="comparison-rows">
          <div class="comparison-row"><h4>${I18n.t('comp_fees_label')}</h4><p>${comp.public.fees}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_selection_label')}</h4><p>${comp.public.selection}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_admission_label')}</h4><p>${comp.public.admission}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_recognition_label')}</h4><p>${comp.public.recognition}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_insertion_label')}</h4><p>${comp.public.insertion}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_campus_label')}</h4><p>${comp.public.campus}</p></div>
        </div>
      </div>

      <!-- Enseignement Privé -->
      <div class="comparison-panel prive glass">
        <h3 class="comparison-title"><i class="fa-solid fa-graduation-cap"></i> ${comp.prive.title}</h3>
        <div class="comparison-rows">
          <div class="comparison-row"><h4>${I18n.t('comp_fees_label')}</h4><p>${comp.prive.fees}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_selection_label')}</h4><p>${comp.prive.selection}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_admission_label')}</h4><p>${comp.prive.admission}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_recognition_label')}</h4><p>${comp.prive.recognition}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_insertion_label')}</h4><p>${comp.prive.insertion}</p></div>
          <div class="comparison-row"><h4>${I18n.t('comp_campus_label')}</h4><p>${comp.prive.campus}</p></div>
        </div>
      </div>
    `;
  }


  /* ==========================================================================
     ONGLET 5: PARCOURS TARGET ISCAE PLANNER
     ========================================================================== */
  let activeIscaeRouteIdx = 0;

  function initIscaePlanner() {
    const introPara = document.getElementById('iscae-intro-paragraph');
    if (introPara) {
      introPara.textContent = data.iscaePathway.introduction;
    }

    renderRouteTabs();
    renderTimeline();
    renderSubjects();
    renderChecklist();
  }

  // 1. Onglets des différentes Voies d'intégration
  function renderRouteTabs() {
    const tabsContainer = document.getElementById('routeTabs');
    if (!tabsContainer) return;
    tabsContainer.innerHTML = '';

    data.iscaePathway.routes.forEach((route, idx) => {
      const btn = document.createElement('button');
      btn.className = `route-tab-btn ${idx === activeIscaeRouteIdx ? 'active' : ''}`;
      
      // Prendre une partie courte pour le libellé
      const shortTitle = route.title.split(':')[0] || route.title;
      btn.textContent = shortTitle;
      
      btn.addEventListener('click', () => {
        activeIscaeRouteIdx = idx;
        renderRouteTabs();
        renderTimeline();
      });
      tabsContainer.appendChild(btn);
    });
  }

  // Helper pour remplacer le gras Markdown **texte** en HTML <strong>
  function formatMarkdownText(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  }

  // 2. Ligne chronologique des étapes pour la Voie sélectionnée
  function renderTimeline() {
    const listContainer = document.getElementById('timelineList');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    const route = data.iscaePathway.routes[activeIscaeRouteIdx];
    if (!route) return;

    route.steps.forEach((stepText, idx) => {
      const stepItem = document.createElement('div');
      stepItem.className = 'timeline-step';
      
      const formattedText = formatMarkdownText(stepText);

      stepItem.innerHTML = `
        <div class="timeline-node"></div>
        <div class="timeline-step-content">
          <div class="timeline-step-num">${I18n.t('iscae_step_label')} ${idx + 1}</div>
          <div class="timeline-step-text">${formattedText}</div>
        </div>
      `;
      
      listContainer.appendChild(stepItem);
    });
  }

  // 3. Conseils par matières du concours
  function renderSubjects() {
    const container = document.getElementById('subjectsList');
    if (!container) return;
    container.innerHTML = '';

    data.iscaePathway.concoursSubjects.forEach(sub => {
      const div = document.createElement('div');
      div.className = 'subject-item';
      div.innerHTML = `
        <div class="subject-header">
          <span class="subject-name">${sub.name}</span>
          <span class="subject-coef">${sub.weight}</span>
        </div>
        <div class="subject-tips">${sub.tips}</div>
      `;
      container.appendChild(div);
    });
  }

  // 4. Checklist interactive de préparation (avec localStorage)
  function renderChecklist() {
    const container = document.getElementById('checklistItems');
    const progressFill = document.getElementById('checklistProgressFill');
    if (!container || !progressFill) return;
    container.innerHTML = '';

    const list = data.iscaePathway.checklist;

    list.forEach(item => {
      // Lire l'état sauvegardé
      const isChecked = localStorage.getItem(item.id) === 'true';

      const div = document.createElement('div');
      div.className = `checklist-item ${isChecked ? 'checked' : ''}`;
      div.setAttribute('data-id', item.id);
      
      div.innerHTML = `
        <div class="checkbox-custom">
          <i class="fa-solid fa-check"></i>
        </div>
        <span class="checklist-text">${item.text}</span>
      `;

      // Clic pour cocher/décocher
      div.addEventListener('click', () => {
        const currentlyChecked = div.classList.contains('checked');
        if (currentlyChecked) {
          div.classList.remove('checked');
          localStorage.setItem(item.id, 'false');
        } else {
          div.classList.add('checked');
          localStorage.setItem(item.id, 'true');
        }
        updateChecklistProgress(list.length);
      });

      container.appendChild(div);
    });

    updateChecklistProgress(list.length);
  }

  function updateChecklistProgress(totalCount) {
    const progressFill = document.getElementById('checklistProgressFill');
    if (!progressFill) return;

    const checkedItems = document.querySelectorAll('.checklist-item.checked');
    const checkedCount = checkedItems.length;

    const percent = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;
    progressFill.style.width = `${percent}%`;
  }

  /* ==========================================================================
     INITIALISATION GÉNÉRALE DE L'APPLICATION
     ========================================================================== */
  function init() {
    // Initialisation du sélecteur de langue
    initLangSwitcher();

    // Appliquer la langue sauvegardée (ou fr par défaut)
    applyLanguage();

    // Les sections sont déjà initialisées par applyLanguage()
    // Juste rattacher les écouteurs du simulateur
    if (simulateBtn) {
      simulateBtn.addEventListener('click', () => {
        const grade = parseFloat(bacGradeInput.value);
        const bacType = bacTypeSelect.value;
        if (isNaN(grade) || grade < 10 || grade > 20) {
          alert(I18n.t('sim_alert_invalid'));
          return;
        }
        calculateAdmission(grade, bacType);
      });
    }
  }

  // Lancement
  init();
});
