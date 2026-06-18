/**
 * PAN ADIME · Consulta Nutricional en Diabetes
 * script.js — Main Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // ─── STATE MANAGEMENT ──────────────────────────────────────────
  const AppState = {
    currentModule: 'valoracion',
    theme: localStorage.getItem('pan_theme') || 'light',
    patient: {
      peso: null,
      talla: null,
      edad: null,
      sexo: null,
      tipoDM: null
    },
    nutrition: {
      get: null,
      kcalTarget: 0,
      macros: { cho: 50, prot: 20, fat: 30 }
    },
    smaeTotals: { eq: 0, kcal: 0, cho: 0, prot: 0, fat: 0 },
    smaePrescribed: { kcal: 0, cho: 0, prot: 0, fat: 0 }
  };

  // ─── UI ELEMENTS ───────────────────────────────────────────────
  const els = {
    // Navigation
    sidebar: document.getElementById('sidebar'),
    sidebarCollapseBtn: document.getElementById('sidebarCollapseBtn'),
    hamburgerBtn: document.getElementById('hamburgerBtn'),
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.getElementById('themeIcon'),
    themeLabel: document.getElementById('themeLabel'),
    navModuleBtns: document.querySelectorAll('.nav-module-btn'),
    modules: document.querySelectorAll('.module'),
    stepperSteps: document.querySelectorAll('.stepper-step'),
    
    // Subtabs
    subtabs: document.querySelectorAll('.subtab'),
    subtabContents: document.querySelectorAll('.subtab-content'),

    // Forms - General
    pacNombre: document.getElementById('pacNombre'),
    pacEdad: document.getElementById('pacEdad'),
    pacSexo: document.getElementById('pacSexo'),
    pacTipoDM: document.getElementById('pacTipoDM'),
    
    // Forms - Antropometría
    antPeso: document.getElementById('antPeso'),
    antTalla: document.getElementById('antTalla'),
    antIMC: document.getElementById('antIMC'),
    badgeIMC: document.getElementById('badgeIMC'),
    antClasIMC: document.getElementById('antClasIMC'),
    antCintura: document.getElementById('antCintura'),
    antCadera: document.getElementById('antCadera'),
    antICC: document.getElementById('antICC'),
    badgeCintura: document.getElementById('badgeCintura'),
    badgeICC: document.getElementById('badgeICC'),
    antPlTriceps: document.getElementById('antPlTriceps'),
    antPlBiceps: document.getElementById('antPlBiceps'),
    antPlSubescapular: document.getElementById('antPlSubescapular'),
    antPlSuprailiaco: document.getElementById('antPlSuprailiaco'),
    antPorcGrasa: document.getElementById('antPorcGrasa'),
    antMasaGrasa: document.getElementById('antMasaGrasa'),
    antMLG: document.getElementById('antMLG'),
    btnCalcAntro: document.getElementById('btnCalcAntro'),

    // Forms - Bioquímicos
    bioGlucosa: document.getElementById('bioGlucosa'),
    bioHbA1c: document.getElementById('bioHbA1c'),
    bioColTotal: document.getElementById('bioColTotal'),
    bioLDL: document.getElementById('bioLDL'),
    bioHDL: document.getElementById('bioHDL'),
    bioTG: document.getElementById('bioTG'),
    bioCreatinina: document.getElementById('bioCreatinina'),
    bioTFG: document.getElementById('bioTFG'),
    bioAlbumina: document.getElementById('bioAlbumina'),
    bioTAS: document.getElementById('bioTAS'),
    bioTAD: document.getElementById('bioTAD'),
    btnCalcBio: document.getElementById('btnCalcBio'),
    symptomsGrid: document.getElementById('symptomsGrid'),

    // Forms - Dietéticos
    escalaHambre: document.getElementById('escalaHambre'),
    valHambre: document.getElementById('valHambre'),
    escalaSaciedad: document.getElementById('escalaSaciedad'),
    valSaciedad: document.getElementById('valSaciedad'),

    // PES Builder
    pesProblema: document.getElementById('pesProblema'),
    pesEtiologia: document.getElementById('pesEtiologia'),
    pesSignos: document.getElementById('pesSignos'),
    pesStatement: document.getElementById('pesStatement'),
    pesValidation: document.getElementById('pesValidation'),
    anomaliesList: document.getElementById('anomaliesList'),
    etiSuggestionsList: document.getElementById('etiSuggestionsList'),
    autoSignsList: document.getElementById('autoSignsList'),

    // GET Calculator
    psWeight: document.getElementById('psWeight'),
    psHeight: document.getElementById('psHeight'),
    psAge: document.getElementById('psAge'),
    psSex: document.getElementById('psSex'),
    eqSelect: document.getElementById('eqSelect'),
    factorAF: document.getElementById('factorAF'),
    factorEstres: document.getElementById('factorEstres'),
    btnCalcGET: document.getElementById('btnCalcGET'),
    getResultsPanel: document.getElementById('getResultsPanel'),
    eqResultsGrid: document.getElementById('eqResultsGrid'),
    getFinal: document.getElementById('getFinal'),

    // Macros & SMAE
    kcalTarget: document.getElementById('kcalTarget'),
    btnUseGET: document.getElementById('btnUseGET'),
    sliderCHO: document.getElementById('sliderCHO'),
    sliderProt: document.getElementById('sliderProt'),
    sliderFat: document.getElementById('sliderFat'),
    lblCHO: document.getElementById('lblCHO'),
    lblProt: document.getElementById('lblProt'),
    lblFat: document.getElementById('lblFat'),
    gramsCHO: document.getElementById('gramsCHO'),
    gramsProt: document.getElementById('gramsProt'),
    gramsFat: document.getElementById('gramsFat'),
    kcalCHO: document.getElementById('kcalCHO'),
    kcalProt: document.getElementById('kcalProt'),
    kcalFat: document.getElementById('kcalFat'),
    macroTotalPct: document.getElementById('macroTotalPct'),
    macroStatus: document.getElementById('macroStatus'),
    btnCalcSMAE: document.getElementById('btnCalcSMAE'),
    smaeResults: document.getElementById('smaeResults'),
    smaeBody: document.getElementById('smaeBody'),
    
    // SMAE Totals
    smaeTotalEq: document.getElementById('smaeTotalEq'),
    smaeTotalKcal: document.getElementById('smaeTotalKcal'),
    smaeTotalCHO: document.getElementById('smaeTotalCHO'),
    smaeTotalProt: document.getElementById('smaeTotalProt'),
    smaeTotalFat: document.getElementById('smaeTotalFat'),
    smaePrescKcal: document.getElementById('smaePrescKcal'),
    smaePrescCHO: document.getElementById('smaePrescCHO'),
    smaePrescProt: document.getElementById('smaePrescProt'),
    smaePrescFat: document.getElementById('smaePrescFat'),
    smaeAdecKcal: document.getElementById('smaeAdecKcal'),
    smaeAdecCHO: document.getElementById('smaeAdecCHO'),
    smaeAdecProt: document.getElementById('smaeAdecProt'),
    smaeAdecFat: document.getElementById('smaeAdecFat'),

    // Menu Designer
    menuBody: document.getElementById('menuBody'),

    // Monitoring
    btnEvaluar: document.getElementById('btnEvaluar'),
    feedbackPanel: document.getElementById('feedbackPanel'),
    scoreNum: document.getElementById('scoreNum'),
    scoreCircle: document.getElementById('scoreCircle'),
    scoreText: document.getElementById('scoreText'),
    feedbackSections: document.getElementById('feedbackSections'),
    
    // Modal
    modalOverlay: document.getElementById('modalOverlay'),
    modalCard: document.getElementById('modalCard'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    modalIcon: document.getElementById('modalIcon'),
    modalClose: document.getElementById('modalClose'),
    modalOk: document.getElementById('modalOk')
  };

  // SMAE Database (4ta Edición)
  const smaeData = [
    { id: 'cer-sg', name: 'Cereales sin grasa', kcal: 70, cho: 15, prot: 2, fat: 0 },
    { id: 'cer-cg', name: 'Cereales con grasa', kcal: 115, cho: 15, prot: 2, fat: 5 },
    { id: 'leg', name: 'Leguminosas', kcal: 120, cho: 20, prot: 8, fat: 1 },
    { id: 'verd', name: 'Verduras', kcal: 25, cho: 4, prot: 2, fat: 0 },
    { id: 'fru', name: 'Frutas', kcal: 60, cho: 15, prot: 0, fat: 0 },
    { id: 'aoa-mbg', name: 'AOA Muy bajo en grasa', kcal: 40, cho: 0, prot: 7, fat: 1 },
    { id: 'aoa-bg', name: 'AOA Bajo en grasa', kcal: 55, cho: 0, prot: 7, fat: 3 },
    { id: 'aoa-mg', name: 'AOA Moderado en grasa', kcal: 75, cho: 0, prot: 7, fat: 5 },
    { id: 'aoa-ag', name: 'AOA Alto en grasa', kcal: 100, cho: 0, prot: 7, fat: 8 },
    { id: 'lech-des', name: 'Leche Descremada', kcal: 95, cho: 12, prot: 9, fat: 2 },
    { id: 'lech-sem', name: 'Leche Semidescremada', kcal: 110, cho: 12, prot: 9, fat: 4 },
    { id: 'lech-ent', name: 'Leche Entera', kcal: 150, cho: 12, prot: 9, fat: 8 },
    { id: 'gras-sp', name: 'Grasas sin proteína', kcal: 45, cho: 0, prot: 0, fat: 5 },
    { id: 'gras-cp', name: 'Grasas con proteína', kcal: 70, cho: 3, prot: 3, fat: 5 },
    { id: 'azu-sg', name: 'Azúcares sin grasa', kcal: 40, cho: 10, prot: 0, fat: 0 },
    { id: 'azu-cg', name: 'Azúcares con grasa', kcal: 85, cho: 10, prot: 0, fat: 5 }
  ];

  // ─── INITIALIZATION ────────────────────────────────────────────
  function init() {
    setTheme(AppState.theme);
    bindEvents();
    renderSMAETable();
    renderMenuTable();
  }

  // ─── EVENT BINDING ─────────────────────────────────────────────
  function bindEvents() {
    // Navigation
    els.navModuleBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const module = e.currentTarget.dataset.module;
        navigateToModule(module);
        if(window.innerWidth <= 768) els.sidebar.classList.remove('mobile-open');
      });
    });

    els.stepperSteps.forEach(step => {
      step.addEventListener('click', (e) => {
        navigateToModule(e.currentTarget.dataset.step);
      });
    });

    els.sidebarCollapseBtn.addEventListener('click', () => {
      document.querySelector('.app-shell').classList.toggle('sidebar-collapsed');
    });

    els.hamburgerBtn.addEventListener('click', () => {
      els.sidebar.classList.add('mobile-open');
    });

    els.themeToggle.addEventListener('click', () => {
      const newTheme = AppState.theme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
    });

    // Subtabs
    els.subtabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const target = e.currentTarget;
        const subtabId = target.dataset.subtab;
        
        // Find parent subtabs container
        const subtabsContainer = target.closest('.subtabs');
        subtabsContainer.querySelectorAll('.subtab').forEach(t => t.classList.remove('active'));
        target.classList.add('active');
        
        // Find corresponding content section
        const moduleSection = target.closest('.module');
        moduleSection.querySelectorAll('.subtab-content').forEach(c => c.classList.remove('active'));
        document.getElementById(`subtab-${subtabId}`).classList.add('active');
      });
    });

    // Inputs Sync
    els.pacEdad.addEventListener('input', (e) => { AppState.patient.edad = Number(e.target.value); updatePatientSummary(); });
    els.pacPeso = els.antPeso; // Map for convenience
    els.pacPeso.addEventListener('input', (e) => { AppState.patient.peso = Number(e.target.value); updatePatientSummary(); });
    els.antTalla.addEventListener('input', (e) => { AppState.patient.talla = Number(e.target.value); updatePatientSummary(); });
    els.pacSexo.addEventListener('change', (e) => { AppState.patient.sexo = e.target.value; updatePatientSummary(); });
    els.pacTipoDM.addEventListener('change', (e) => { AppState.patient.tipoDM = e.target.value; });

    // Buttons
    els.btnCalcAntro.addEventListener('click', calculateAnthropometry);
    els.btnCalcBio.addEventListener('click', evaluateBiomarkers);
    
    // Sliders (Hambre/Saciedad)
    els.escalaHambre.addEventListener('input', (e) => { els.valHambre.textContent = e.target.value; });
    els.escalaSaciedad.addEventListener('input', (e) => { els.valSaciedad.textContent = e.target.value; });

    // PES Builder
    els.pesProblema.addEventListener('change', updatePESStatement);
    els.pesEtiologia.addEventListener('input', updatePESStatement);
    els.pesSignos.addEventListener('input', updatePESStatement);

    // Intervention
    els.btnCalcGET.addEventListener('click', calculateGET);
    els.btnUseGET.addEventListener('click', useCalculatedGET);
    
    // Macros
    [els.sliderCHO, els.sliderProt, els.sliderFat].forEach(slider => {
      slider.addEventListener('input', handleMacroSliderChange);
    });
    els.kcalTarget.addEventListener('input', updateMacroGrams);

    // SMAE
    els.btnCalcSMAE.addEventListener('click', () => {
      els.smaeResults.style.display = 'block';
    });

    // Monitoring
    els.btnEvaluar.addEventListener('click', evaluateConsultation);

    // Modal
    els.modalClose.addEventListener('click', closeModal);
    els.modalOk.addEventListener('click', closeModal);
    els.modalOverlay.addEventListener('click', (e) => {
      if(e.target === els.modalOverlay) closeModal();
    });
  }

  // ─── NAVIGATION & UI ───────────────────────────────────────────
  function navigateToModule(moduleId) {
    AppState.currentModule = moduleId;
    
    // Update Sidebar
    els.navModuleBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.module === moduleId);
    });

    // Update Modules visibility
    els.modules.forEach(mod => {
      mod.style.display = mod.id === `mod-${moduleId}` ? 'block' : 'none';
    });

    // Update Stepper
    let reachedCurrent = false;
    els.stepperSteps.forEach(step => {
      const stepId = step.dataset.step;
      step.classList.remove('active', 'completed');
      
      if (stepId === moduleId) {
        step.classList.add('active');
        reachedCurrent = true;
      } else if (!reachedCurrent) {
        step.classList.add('completed');
      }
    });

    // Special module init triggers
    if (moduleId === 'diagnostico') {
      populateAnomalies();
    }
  }

  function setTheme(theme) {
    AppState.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pan_theme', theme);
    
    if (theme === 'dark') {
      els.themeIcon.textContent = '☀️';
      els.themeLabel.textContent = 'Modo Claro';
    } else {
      els.themeIcon.textContent = '🌙';
      els.themeLabel.textContent = 'Modo Oscuro';
    }
  }

  function updatePatientSummary() {
    const { peso, talla, edad, sexo } = AppState.patient;
    els.psWeight.textContent = peso || '—';
    els.psHeight.textContent = talla || '—';
    els.psAge.textContent = edad || '—';
    els.psSex.textContent = sexo === 'M' ? 'Masculino' : (sexo === 'F' ? 'Femenino' : '—');
  }

  function showModal(title, msg, type = 'warning') {
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = msg;
    
    const icons = { warning: '⚠️', error: '❌', success: '✅', info: 'ℹ️' };
    els.modalIcon.textContent = icons[type];
    
    els.modalOverlay.style.display = 'flex';
  }

  function closeModal() {
    els.modalOverlay.style.display = 'none';
  }

  // ─── CALCULATION: ANTHROPOMETRY ────────────────────────────────
  function calculateAnthropometry() {
    const peso = parseFloat(els.antPeso.value);
    const talla = parseFloat(els.antTalla.value);
    const cintura = parseFloat(els.antCintura.value);
    const cadera = parseFloat(els.antCadera.value);
    const edad = parseInt(els.pacEdad.value);
    const sexo = els.pacSexo.value;

    if (!peso || !talla) {
      showModal('Datos incompletos', 'Ingrese peso y talla para calcular el IMC.');
      return;
    }

    // IMC
    const tallaM = talla / 100;
    const imc = peso / (tallaM * tallaM);
    els.antIMC.value = imc.toFixed(1);

    let classIMC = '';
    let badgeClass = 'normal';
    if (imc < 18.5) { classIMC = 'Bajo peso'; badgeClass = 'alert'; }
    else if (imc < 25) { classIMC = 'Normal'; badgeClass = 'normal'; }
    else if (imc < 30) { classIMC = 'Sobrepeso'; badgeClass = 'alert'; }
    else if (imc < 35) { classIMC = 'Obesidad I'; badgeClass = 'critical'; }
    else if (imc < 40) { classIMC = 'Obesidad II'; badgeClass = 'critical'; }
    else { classIMC = 'Obesidad III'; badgeClass = 'critical'; }

    els.antClasIMC.value = classIMC;
    els.badgeIMC.className = `field-badge ${badgeClass}`;
    els.badgeIMC.textContent = classIMC;

    // ICC
    if (cintura && cadera) {
      const icc = cintura / cadera;
      els.antICC.value = icc.toFixed(2);
      
      let iccClass = 'normal';
      let iccText = 'Riesgo Bajo';
      if (sexo === 'M') {
        if (icc >= 1.0) { iccClass = 'critical'; iccText = 'Riesgo Alto'; }
        else if (icc >= 0.9) { iccClass = 'alert'; iccText = 'Riesgo Moderado'; }
      } else if (sexo === 'F') {
        if (icc >= 0.85) { iccClass = 'critical'; iccText = 'Riesgo Alto'; }
        else if (icc >= 0.8) { iccClass = 'alert'; iccText = 'Riesgo Moderado'; }
      }
      
      els.badgeICC.className = `field-badge ${iccClass}`;
      els.badgeICC.textContent = iccText;
    }

    // Waist circumference risk
    if (cintura) {
      let cintClass = 'normal';
      let cintText = 'Normal';
      if (sexo === 'M' && cintura > 90) { cintClass = 'critical'; cintText = 'Riesgo CV Alto'; }
      else if (sexo === 'F' && cintura > 80) { cintClass = 'critical'; cintText = 'Riesgo CV Alto'; }
      
      els.badgeCintura.className = `field-badge ${cintClass}`;
      els.badgeCintura.textContent = cintText;
    }

    // % Fat (Durnin-Womersley)
    const tri = parseFloat(els.antPlTriceps.value);
    const bi = parseFloat(els.antPlBiceps.value);
    const sub = parseFloat(els.antPlSubescapular.value);
    const sup = parseFloat(els.antPlSuprailiaco.value);

    if (tri && bi && sub && sup && edad && sexo) {
      const sumPliegues = tri + bi + sub + sup;
      const logSum = Math.log10(sumPliegues);
      let d = 0; // Densidad
      
      if (sexo === 'M') {
        if (edad < 20) d = 1.1620 - 0.0630 * logSum;
        else if (edad < 30) d = 1.1631 - 0.0632 * logSum;
        else if (edad < 40) d = 1.1422 - 0.0544 * logSum;
        else if (edad < 50) d = 1.1620 - 0.0700 * logSum;
        else d = 1.1715 - 0.0779 * logSum;
      } else {
        if (edad < 20) d = 1.1549 - 0.0678 * logSum;
        else if (edad < 30) d = 1.1599 - 0.0717 * logSum;
        else if (edad < 40) d = 1.1423 - 0.0632 * logSum;
        else if (edad < 50) d = 1.1333 - 0.0612 * logSum;
        else d = 1.1339 - 0.0645 * logSum;
      }

      // Siri equation for % Fat
      const pctFat = (4.95 / d - 4.50) * 100;
      els.antPorcGrasa.value = `${pctFat.toFixed(1)}%`;
      
      const massFat = peso * (pctFat / 100);
      els.antMasaGrasa.value = massFat.toFixed(1);
      els.antMLG.value = (peso - massFat).toFixed(1);
    }
  }

  // ─── EVALUATE BIOMARKERS ───────────────────────────────────────
  function evaluateBiomarkers() {
    const checkVal = (input, minNormal, maxNormal, badgeElem) => {
      const val = parseFloat(input.value);
      if (!val) {
        badgeElem.textContent = '';
        badgeElem.className = 'field-badge';
        return null;
      }
      
      let status = 'normal';
      let text = 'Normal';
      
      if (val < minNormal) {
        status = 'alert';
        text = 'Bajo';
      } else if (val > maxNormal) {
        status = 'critical';
        text = 'Alto';
      }
      
      badgeElem.className = `field-badge ${status}`;
      badgeElem.textContent = text;
      return { val, status, text };
    };

    // Glucosa (ADA: Normal < 100, Prediabetes 100-125, Diabetes >= 126)
    // Para paciente ya diabético, metas: Ayuno 80-130
    const esDiabetico = !!els.pacTipoDM.value;
    const metaGlucosaMax = esDiabetico ? 130 : 99;
    checkVal(els.bioGlucosa, 70, metaGlucosaMax, els.badgeGlucosa);

    // HbA1c (Meta ADA: < 7.0%)
    checkVal(els.bioHbA1c, 4.0, 7.0, els.badgeHbA1c);

    // Lipids
    checkVal(els.bioColTotal, 0, 200, els.badgeColTotal);
    checkVal(els.bioLDL, 0, 100, els.badgeLDL);
    checkVal(els.bioTG, 0, 150, els.badgeTG);
    
    // HDL (M > 40, F > 50)
    const sexo = els.pacSexo.value;
    const minHDL = sexo === 'F' ? 50 : 40;
    const hdlVal = parseFloat(els.bioHDL.value);
    if (hdlVal) {
      if (hdlVal < minHDL) {
        els.badgeHDL.className = 'field-badge critical';
        els.badgeHDL.textContent = 'Bajo Riesgo CV';
      } else {
        els.badgeHDL.className = 'field-badge normal';
        els.badgeHDL.textContent = 'Protector';
      }
    }

    // TFG (CKD-EPI)
    const cr = parseFloat(els.bioCreatinina.value);
    const edad = parseInt(els.pacEdad.value);
    if (cr && edad && sexo) {
      // Simplified CKD-EPI 2021
      let kappa = sexo === 'F' ? 0.7 : 0.9;
      let alpha = sexo === 'F' ? -0.241 : -0.302;
      let min = Math.min(cr / kappa, 1);
      let max = Math.max(cr / kappa, 1);
      
      let tfg = 142 * Math.pow(min, alpha) * Math.pow(max, -1.200) * Math.pow(0.9938, edad);
      if (sexo === 'F') tfg *= 1.012;

      els.bioTFG.value = tfg.toFixed(1);
      
      let tfgClass = 'normal';
      let tfgText = 'G1 Normal';
      if (tfg < 15) { tfgClass = 'critical'; tfgText = 'G5 Falla Renal'; }
      else if (tfg < 30) { tfgClass = 'critical'; tfgText = 'G4 Severo'; }
      else if (tfg < 45) { tfgClass = 'alert'; tfgText = 'G3b Mod-Severo'; }
      else if (tfg < 60) { tfgClass = 'alert'; tfgText = 'G3a Mod-Leve'; }
      else if (tfg < 90) { tfgClass = 'normal'; tfgText = 'G2 Leve'; }
      
      els.badgeTFG.className = `field-badge ${tfgClass}`;
      els.badgeTFG.textContent = tfgText;
    }

    checkVal(els.bioTAS, 90, 130, els.badgeTAS);
    checkVal(els.bioTAD, 60, 80, els.badgeTAD);
  }

  // ─── PES BUILDER ───────────────────────────────────────────────
  function populateAnomalies() {
    const anomalies = [];

    // Check Anthropometry
    const imcStatus = els.badgeIMC.textContent;
    if (imcStatus && imcStatus !== 'Normal') anomalies.push(`IMC: ${imcStatus}`);
    
    // Check Biomarkers
    if (els.badgeHbA1c.classList.contains('critical')) {
      anomalies.push(`HbA1c Alta (${els.bioHbA1c.value}%)`);
    }
    if (els.badgeGlucosa.classList.contains('critical')) {
      anomalies.push(`Hiperglucemia Ayuno (${els.bioGlucosa.value} mg/dL)`);
    }
    if (els.badgeLDL.classList.contains('critical')) anomalies.push('LDL Elevado');
    if (els.badgeTG.classList.contains('critical')) anomalies.push('Hipertrigliceridemia');
    
    // Check Symptoms
    const checkedSymptoms = Array.from(els.symptomsGrid.querySelectorAll('input:checked')).map(cb => cb.value);
    checkedSymptoms.forEach(s => anomalies.push(`Síntoma: ${s}`));

    // Render
    els.anomaliesList.innerHTML = '';
    if (anomalies.length === 0) {
      els.anomaliesList.innerHTML = '<p class="empty-state">No se detectaron hallazgos anormales en la valoración.</p>';
    } else {
      anomalies.forEach(a => {
        const span = document.createElement('span');
        span.className = 'anomaly-badge alert';
        span.textContent = a;
        els.anomaliesList.appendChild(span);
      });
    }

    // Populate auto-signs
    els.autoSignsList.innerHTML = '';
    anomalies.forEach(a => {
      const chip = document.createElement('span');
      chip.className = 'sign-chip';
      chip.textContent = `+ ${a}`;
      chip.onclick = () => {
        const current = els.pesSignos.value;
        els.pesSignos.value = current ? `${current}, ${a}` : a;
        updatePESStatement();
      };
      els.autoSignsList.appendChild(chip);
    });
  }

  function updatePESStatement() {
    const p = els.pesProblema.value;
    const e = els.pesEtiologia.value.trim();
    const s = els.pesSignos.value.trim();

    if (!p && !e && !s) {
      els.pesStatement.innerHTML = '<span class="pes-placeholder">Complete los tres componentes (P, E y S) para generar el enunciado diagnóstico…</span>';
      els.pesValidation.innerHTML = '';
      return;
    }

    let html = '';
    let isValid = true;
    
    if (p) html += `<strong>${p}</strong>`;
    else { html += `<span class="pes-placeholder">[Problema faltante]</span>`; isValid = false; }
    
    html += ' relacionado con ';
    
    if (e) html += `<em>${e}</em>`;
    else { html += `<span class="pes-placeholder">[Etiología faltante]</span>`; isValid = false; }
    
    html += ' evidenciado por ';
    
    if (s) html += `<u>${s}</u>.`;
    else { html += `<span class="pes-placeholder">[Signos/Síntomas faltantes]</span>`; isValid = false; }

    els.pesStatement.innerHTML = html;

    if (isValid) {
      els.pesValidation.innerHTML = '<span class="valid">✅ Estructura PES correcta</span>';
    } else {
      els.pesValidation.innerHTML = '<span class="invalid">⚠️ Faltan componentes en el enunciado</span>';
    }
  }

  // ─── CALCULATE ENERGY EXPENDITURE (GET) ────────────────────────
  function calculateGET() {
    const { peso, talla, edad, sexo } = AppState.patient;
    
    if (!peso || !talla || !edad || !sexo) {
      showModal('Datos incompletos', 'Asegúrese de haber completado Peso, Talla, Edad y Sexo en el módulo de Valoración.');
      return;
    }

    const af = parseFloat(els.factorAF.value);
    const estres = parseFloat(els.factorEstres.value);
    const multiplier = af * estres;

    // Equations
    const harris = sexo === 'M' 
      ? 88.362 + (13.397 * peso) + (4.799 * talla) - (5.677 * edad)
      : 447.593 + (9.247 * peso) + (3.098 * talla) - (4.330 * edad);

    const mifflin = sexo === 'M'
      ? (10 * peso) + (6.25 * talla) - (5 * edad) + 5
      : (10 * peso) + (6.25 * talla) - (5 * edad) - 161;

    let valencia = 0;
    if (sexo === 'M') {
      if (edad < 30) valencia = (13.37 * peso) + 747;
      else if (edad <= 60) valencia = (13.08 * peso) + 693;
      else valencia = (14.21 * peso) + 429;
    } else {
      if (edad < 30) valencia = (11.02 * peso) + 679;
      else if (edad <= 60) valencia = (10.92 * peso) + 677;
      else valencia = (10.98 * peso) + 520;
    }

    let oms = 0;
    if (sexo === 'M') {
      if (edad < 30) oms = (15.3 * peso) + 679;
      else if (edad <= 60) oms = (11.6 * peso) + 879;
      else oms = (13.5 * peso) + 487;
    } else {
      if (edad < 30) oms = (14.7 * peso) + 496;
      else if (edad <= 60) oms = (8.7 * peso) + 829;
      else oms = (10.5 * peso) + 596;
    }

    const results = { harris, mifflin, valencia, oms };
    
    // Render Results Grid
    els.eqResultsGrid.innerHTML = '';
    Object.entries(results).forEach(([key, tmb]) => {
      const get = tmb * multiplier;
      const card = document.createElement('div');
      card.className = `eq-card ${els.eqSelect.value === key ? 'selected' : ''}`;
      card.innerHTML = `
        <div class="eq-name">${key.toUpperCase()}</div>
        <div class="eq-tmb">${Math.round(get)} <span style="font-size:0.6em;color:var(--text-light)">kcal</span></div>
        <div class="eq-tmb-label">TMB: ${Math.round(tmb)} kcal</div>
      `;
      els.eqResultsGrid.appendChild(card);
    });

    // Final GET
    let finalEq = els.eqSelect.value;
    if (finalEq === 'all') finalEq = 'mifflin'; // Default to Mifflin if 'all' is selected
    
    const finalGET = Math.round(results[finalEq] * multiplier);
    AppState.nutrition.get = finalGET;

    let eqName = '';
    switch(finalEq) {
      case 'mifflin': eqName = 'Mifflin-St. Jeor'; break;
      case 'harris': eqName = 'Harris-Benedict'; break;
      case 'valencia': eqName = 'Valencia (México)'; break;
      case 'oms': eqName = 'OMS'; break;
    }

    els.getFinal.innerHTML = `
      <div class="get-label">Gasto Energético Total (${eqName})</div>
      <div class="get-value">${finalGET} kcal/día</div>
    `;

    els.getResultsPanel.style.display = 'block';
  }

  function useCalculatedGET() {
    if (AppState.nutrition.get) {
      els.kcalTarget.value = AppState.nutrition.get;
      updateMacroGrams();
    } else {
      showModal('Sin calcular', 'Primero debe calcular el Gasto Energético.');
    }
  }

  // ─── MACRONUTRIENTS ────────────────────────────────────────────
  function handleMacroSliderChange(e) {
    const id = e.target.id;
    let cho = parseInt(els.sliderCHO.value);
    let prot = parseInt(els.sliderProt.value);
    let fat = parseInt(els.sliderFat.value);

    // Naive adjustment to force 100%
    const total = cho + prot + fat;
    if (total !== 100) {
      const diff = 100 - total;
      // Adjust the one that didn't trigger the event
      if (id === 'sliderCHO') { fat += diff; els.sliderFat.value = fat; }
      else if (id === 'sliderProt') { cho += diff; els.sliderCHO.value = cho; }
      else if (id === 'sliderFat') { cho += diff; els.sliderCHO.value = cho; }
    }

    // Refresh values (clamp to valid ranges just in case)
    cho = parseInt(els.sliderCHO.value);
    prot = parseInt(els.sliderProt.value);
    fat = parseInt(els.sliderFat.value);

    els.lblCHO.textContent = cho;
    els.lblProt.textContent = prot;
    els.lblFat.textContent = fat;

    const newTotal = cho + prot + fat;
    els.macroTotalPct.textContent = newTotal;

    if (newTotal === 100) {
      els.macroStatus.className = 'macro-status ok';
      els.macroStatus.textContent = '✓ Correcto (100%)';
      AppState.nutrition.macros = { cho, prot, fat };
    } else {
      els.macroStatus.className = 'macro-status error';
      els.macroStatus.textContent = '❌ Debe sumar 100%';
    }

    updateMacroGrams();
  }

  function updateMacroGrams() {
    const kcal = parseFloat(els.kcalTarget.value);
    if (!kcal || AppState.nutrition.macros.cho + AppState.nutrition.macros.prot + AppState.nutrition.macros.fat !== 100) return;

    const kcalCHO = kcal * (AppState.nutrition.macros.cho / 100);
    const kcalProt = kcal * (AppState.nutrition.macros.prot / 100);
    const kcalFat = kcal * (AppState.nutrition.macros.fat / 100);

    const gCHO = kcalCHO / 4;
    const gProt = kcalProt / 4;
    const gFat = kcalFat / 9;

    els.kcalCHO.textContent = Math.round(kcalCHO);
    els.kcalProt.textContent = Math.round(kcalProt);
    els.kcalFat.textContent = Math.round(kcalFat);

    els.gramsCHO.textContent = Math.round(gCHO);
    els.gramsProt.textContent = Math.round(gProt);
    els.gramsFat.textContent = Math.round(gFat);

    AppState.smaePrescribed = { kcal, cho: Math.round(gCHO), prot: Math.round(gProt), fat: Math.round(gFat) };
    
    els.smaePrescKcal.textContent = kcal;
    els.smaePrescCHO.textContent = Math.round(gCHO);
    els.smaePrescProt.textContent = Math.round(gProt);
    els.smaePrescFat.textContent = Math.round(gFat);
    
    updateSMAETotals();
  }

  // ─── SMAE SYSTEM ───────────────────────────────────────────────
  function renderSMAETable() {
    els.smaeBody.innerHTML = '';
    smaeData.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.name}</td>
        <td><input type="number" min="0" step="0.5" value="0" class="smae-input" data-id="${item.id}" /></td>
        <td class="s-kcal">0</td>
        <td class="s-cho">0</td>
        <td class="s-prot">0</td>
        <td class="s-fat">0</td>
      `;
      els.smaeBody.appendChild(tr);
    });

    document.querySelectorAll('.smae-input').forEach(input => {
      input.addEventListener('input', handleSMAEInput);
    });
  }

  function handleSMAEInput(e) {
    const input = e.target;
    const eq = parseFloat(input.value) || 0;
    const id = input.dataset.id;
    const itemData = smaeData.find(item => item.id === id);
    const tr = input.closest('tr');

    tr.querySelector('.s-kcal').textContent = (itemData.kcal * eq).toFixed(1);
    tr.querySelector('.s-cho').textContent = (itemData.cho * eq).toFixed(1);
    tr.querySelector('.s-prot').textContent = (itemData.prot * eq).toFixed(1);
    tr.querySelector('.s-fat').textContent = (itemData.fat * eq).toFixed(1);

    updateSMAETotals();
    updateMenuTableRow(id, eq); // Sync with menu designer
  }

  function updateSMAETotals() {
    let totEq = 0, totKcal = 0, totCho = 0, totProt = 0, totFat = 0;
    
    document.querySelectorAll('.smae-input').forEach(input => {
      const eq = parseFloat(input.value) || 0;
      const id = input.dataset.id;
      const itemData = smaeData.find(item => item.id === id);
      
      totEq += eq;
      totKcal += itemData.kcal * eq;
      totCho += itemData.cho * eq;
      totProt += itemData.prot * eq;
      totFat += itemData.fat * eq;
    });

    els.smaeTotalEq.textContent = totEq.toFixed(1);
    els.smaeTotalKcal.textContent = Math.round(totKcal);
    els.smaeTotalCHO.textContent = Math.round(totCho);
    els.smaeTotalProt.textContent = Math.round(totProt);
    els.smaeTotalFat.textContent = Math.round(totFat);

    // Calculate adequacy
    if (AppState.smaePrescribed.kcal > 0) {
      const p = AppState.smaePrescribed;
      const getAdecHtml = (calc, presc) => {
        if (!presc) return '—';
        const adec = (calc / presc) * 100;
        let color = 'var(--text)';
        if (adec < 90 || adec > 110) color = 'var(--red-600)';
        else if (adec < 95 || adec > 105) color = 'var(--amber-600)';
        else color = 'var(--green-600)';
        return `<span style="color:${color}">${Math.round(adec)}%</span>`;
      };

      els.smaeAdecKcal.innerHTML = getAdecHtml(totKcal, p.kcal);
      els.smaeAdecCHO.innerHTML = getAdecHtml(totCho, p.cho);
      els.smaeAdecProt.innerHTML = getAdecHtml(totProt, p.prot);
      els.smaeAdecFat.innerHTML = getAdecHtml(totFat, p.fat);
    }
  }

  // ─── MENU DESIGNER ─────────────────────────────────────────────
  function renderMenuTable() {
    els.menuBody.innerHTML = '';
    smaeData.forEach(item => {
      const tr = document.createElement('tr');
      tr.id = `menu-row-${item.id}`;
      tr.innerHTML = `
        <td>${item.name}</td>
        <td class="m-total">0</td>
        <td><input type="number" min="0" step="0.5" class="menu-dist" data-group="${item.id}" /></td>
        <td><input type="number" min="0" step="0.5" class="menu-dist" data-group="${item.id}" /></td>
        <td><input type="number" min="0" step="0.5" class="menu-dist" data-group="${item.id}" /></td>
        <td><input type="number" min="0" step="0.5" class="menu-dist" data-group="${item.id}" /></td>
        <td><input type="number" min="0" step="0.5" class="menu-dist" data-group="${item.id}" /></td>
        <td class="m-sum">0</td>
      `;
      els.menuBody.appendChild(tr);
    });

    document.querySelectorAll('.menu-dist').forEach(input => {
      input.addEventListener('input', handleMenuDistInput);
    });
  }

  function updateMenuTableRow(id, totalEq) {
    const row = document.getElementById(`menu-row-${id}`);
    if (row) {
      row.querySelector('.m-total').textContent = totalEq;
      checkMenuRowSum(row, totalEq);
    }
  }

  function handleMenuDistInput(e) {
    const row = e.target.closest('tr');
    const totalEq = parseFloat(row.querySelector('.m-total').textContent) || 0;
    checkMenuRowSum(row, totalEq);
  }

  function checkMenuRowSum(row, totalEq) {
    let sum = 0;
    row.querySelectorAll('.menu-dist').forEach(input => {
      sum += parseFloat(input.value) || 0;
    });
    
    const sumCell = row.querySelector('.m-sum');
    sumCell.textContent = sum;
    
    if (sum > totalEq) sumCell.style.color = 'var(--red-600)';
    else if (sum < totalEq) sumCell.style.color = 'var(--amber-600)';
    else sumCell.style.color = 'var(--green-600)';
  }

  // ─── EVALUATION MODULE ─────────────────────────────────────────
  function evaluateConsultation() {
    const alerts = [];
    let score = 100;

    // 1. Check Diabetes Type & Macros (ADA Guidelines)
    const tipoDM = els.pacTipoDM.value;
    const pctCHO = AppState.nutrition.macros.cho;
    const pctFat = AppState.nutrition.macros.fat;
    const hba1c = parseFloat(els.bioHbA1c.value);
    
    if (tipoDM === 'DMG' && pctCHO < 40) {
      alerts.push({ type: 'warning', title: 'Carbohidratos en DM Gestacional', desc: 'No se recomienda restricción severa de carbohidratos (<40%) en el embarazo.', evidence: 'ACOG / ADA 2025' });
      score -= 10;
    }
    
    if (hba1c > 8.0 && pctCHO > 55) {
      alerts.push({ type: 'error', title: 'Descontrol Glucémico vs CHO', desc: 'Paciente con descontrol glucémico (HbA1c >8%). Se sugiere un aporte de CHO moderado (40-50%) para mejorar el control.', evidence: 'ADA 2025 Standards of Care' });
      score -= 15;
    }

    if (pctFat > 35 && parseFloat(els.bioLDL.value) > 130) {
      alerts.push({ type: 'warning', title: 'Grasas vs Perfil de Lípidos', desc: 'Paciente con LDL elevado. Un plan con >35% de grasas puede ser perjudicial si no se controla el tipo de grasa (saturada).', evidence: 'AHA / ACC' });
      score -= 10;
    }

    // 2. Check Renal Function & Protein
    const tfg = parseFloat(els.bioTFG.value);
    const peso = AppState.patient.peso;
    const gProt = AppState.smaePrescribed.prot;
    
    if (tfg && tfg < 60 && peso) {
      const protKg = gProt / peso;
      if (protKg > 1.0) {
        alerts.push({ type: 'error', title: 'Proteína en ERC', desc: `TFG < 60 indicativa de enfermedad renal. Está prescribiendo ${protKg.toFixed(1)} g/kg de proteína. Se recomienda 0.8 g/kg.`, evidence: 'KDIGO / KDOQI' });
        score -= 20;
      }
    }

    // 3. Check PES
    if (!els.pesProblema.value) {
      alerts.push({ type: 'error', title: 'Diagnóstico PES Incompleto', desc: 'No ha seleccionado un Problema Nutricional.', evidence: 'eNCPT' });
      score -= 15;
    }

    // 4. SMAE Adequacy
    const adecKcalStr = els.smaeAdecKcal.textContent.replace('%','');
    const adecKcal = parseInt(adecKcalStr);
    if (!isNaN(adecKcal)) {
      if (adecKcal < 90 || adecKcal > 110) {
        alerts.push({ type: 'error', title: 'Adecuación Calórica (SMAE)', desc: `La distribución de equivalentes tiene una adecuación de ${adecKcal}%. Debe estar entre 95% y 105%.`, evidence: 'Lineamientos de Cálculo Dietético' });
        score -= 15;
      }
    } else {
      alerts.push({ type: 'warning', title: 'SMAE Incompleto', desc: 'No ha finalizado la distribución de equivalentes del SMAE.', evidence: 'Metodología' });
      score -= 10;
    }

    // Render Feedback
    els.feedbackPanel.style.display = 'block';
    els.scoreNum.textContent = Math.max(0, score);
    
    els.scoreCircle.className = 'score-circle';
    if (score >= 90) { els.scoreCircle.classList.add('excellent'); els.scoreText.textContent = 'Excelente abordaje clínico.'; }
    else if (score >= 75) { els.scoreCircle.classList.add('good'); els.scoreText.textContent = 'Buen abordaje con áreas de mejora.'; }
    else if (score >= 60) { els.scoreCircle.classList.add('needs-work'); els.scoreText.textContent = 'Requiere ajustes clínicos importantes.'; }
    else { els.scoreCircle.classList.add('poor'); els.scoreText.textContent = 'Alerta: El plan presenta riesgos para el paciente.'; }

    els.feedbackSections.innerHTML = '';
    if (alerts.length === 0) {
      els.feedbackSections.innerHTML = `
        <div class="feedback-alert success">
          <h4>✅ Sin alertas detectadas</h4>
          <p>El plan cumple con las directrices clínicas de la ADA y no presenta incongruencias evidentes.</p>
        </div>
      `;
    } else {
      alerts.forEach(a => {
        const div = document.createElement('div');
        div.className = `feedback-alert ${a.type}`;
        div.innerHTML = `
          <h4>${a.type === 'error' ? '❌' : '⚠️'} ${a.title}</h4>
          <p>${a.desc}</p>
          <div class="evidence">Referencia: ${a.evidence}</div>
        `;
        els.feedbackSections.appendChild(div);
      });
    }

    // Render Monitoring Indicators based on PES Signos
    els.monitoringPanel.style.display = 'block';
    els.monitoringIndicators.innerHTML = '';
    
    // Very basic keyword matching to suggest indicators
    const signos = els.pesSignos.value.toLowerCase();
    const indicadores = [];
    if (signos.includes('hba1c') || signos.includes('glucosa')) indicadores.push({ n: 'Hemoglobina Glucosilada (HbA1c)', cur: els.bioHbA1c.value + '%', trg: '< 7.0%' });
    if (signos.includes('peso') || signos.includes('imc')) indicadores.push({ n: 'Peso / IMC', cur: AppState.patient.peso + ' kg', trg: 'Reducción 5-10%' });
    if (signos.includes('ldl') || signos.includes('colesterol')) indicadores.push({ n: 'Colesterol LDL', cur: els.bioLDL.value + ' mg/dL', trg: '< 100 mg/dL' });
    
    if (indicadores.length === 0) indicadores.push({ n: 'Adherencia al plan alimentario', cur: 'Baja', trg: '> 80%' });

    indicadores.forEach(ind => {
      const row = document.createElement('div');
      row.className = 'monitor-indicator-row';
      row.innerHTML = `
        <span class="monitor-name">${ind.n}</span>
        <span>Actual: <span class="monitor-current">${ind.cur}</span></span>
        <span>Meta: <span class="monitor-target">${ind.trg}</span></span>
      `;
      els.monitoringIndicators.appendChild(row);
    });

    // Smooth scroll to results
    els.feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // RUN INIT
  init();
});
