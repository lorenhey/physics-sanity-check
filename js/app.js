/**
 * physics-sanity-check - Controlador Principal de la Aplicación Web (ES / EN)
 */

let currentLang = 'es';
let currentCaseId = 'case_efficiency_pump';

const UI_STRINGS = {
    es: {
        pageTitle: "physics-sanity-check — Validador de Plausibilidad Física y Órdenes de Magnitud",
        brandSubtitle: "Validador de Plausibilidad Física, Órdenes de Magnitud y Metamorphic Testing",
        viewRepo: "Ver Repositorio",
        tabAuditor: "Auditor de Casos",
        tabMetamorphic: "Metamorphic Lab",
        tabRules: "Reglas y Principios",
        tabScales: "Escalas de Referencia",
        tabTerminal: "Terminal CLI",
        tabManifesto: "Manifiesto Físico",
        auditorTitle: "Inspector y Auditor de Plausibilidad Física",
        auditorSubtitle: "El cálculo terminó y arrojó un número. ¿Ese número tiene sentido en la realidad? Evaluá casos de estudio, diagnosticá violaciones termodinámicas y detectá errores de escala de factor $1000$.",
        caseStudyCard: "Caso de Estudio",
        selectCaseLabel: "Seleccionar Caso Curado de Prueba:",
        modelContextLabel: "Contexto Físico del Modelo:",
        phDomain: "Dominio (ej: fluids)",
        phSystem: "Sistema (ej: earth)",
        phModel: "Modelo (ej: incompressible)",
        quantitiesLabel: "Magnitudes del Problema:",
        thVariable: "Variable",
        thValue: "Valor",
        thUnit: "Unidad",
        thType: "Tipo",
        btnEvaluate: "Auditar Plausibilidad",
        btnAddVar: "Variable",
        titleAddQ: "Añadir magnitud personalizada",
        titleResetQ: "Reiniciar variables",
        diagReportTitle: "Informe de Diagnóstico Físico",
        waitingAudit: "Esperando ejecución del auditor...",
        metaTitle: "Metamorphic Testing Lab (Probing de Modelos)",
        metaSubtitle: "Las pruebas unitarias tradicionales solo comprueban valores esperados predecibles. El <strong>Metamorphic Testing</strong> perturba las unidades de entrada (ej. $\\text{m} \\rightarrow \\text{mm}$) y verifica si la salida del modelo conserva estrictamente su significado físico invariable.",
        metaModelCard: "Modelo Computacional a Evaluar",
        metaSelectLabel: "Seleccionar Función Físico-Matemática:",
        metaCodeLabel: "Código Fuente de la Función:",
        btnRunMeta: "Ejecutar Probing Metamórfico",
        metaDiagCard: "Diagnóstico de Invarianza Metamórfica",
        rulesTitle: "Catálogo de Reglas y Límites Físicos",
        rulesSubtitle: "Las leyes de la física establecen barreras infranqueables que ninguna simplificación matemática ni solver numérico puede violar sin perder validez física.",
        scalesTitle: "Compendio de Escalas de Referencia de la Naturaleza",
        scalesSubtitle: "Valores canónicos y límites experimentales curados en astrofísica, biomecánica humana, hidráulica de planta, ciencia de materiales y termodinámica para chequeos logarítmicos de orden de magnitud ($OOM$).",
        termTitle: "Terminal CLI de physics-sanity-check",
        termSubtitle: "Ejecutá los comandos nativos de la CLI psc en tu navegador con respuesta instantánea y asistencia de diagnóstico.",
        phTerminal: "Escribí un comando (ej: demo, check case_efficiency_pump, cases, scales fluids, probe)...",
        footerTagline: "Auditor de Plausibilidad Física",
        footerSource: "Código Fuente",
        footerPortfolio: "Portfolio",
        noVarsLoaded: "No hay variables cargadas.",
        noVarsInCase: "No hay variables cargadas en el caso.",
        varsResetToast: "Variables reiniciadas.",
        varAddedToast: "Variable '{name}' agregada.",
        problemHints: "Pistas del problema:",
        deleteVarTitle: "Eliminar variable",
        promptName: "Nombre de la variable física (ej: flow_rate, temperature, pressure):",
        promptValue: "Valor numérico (ej: 100, -15, 1.4):",
        promptUnit: "Unidad (ej: m/s, Pa, kPa, bar, K, degC, kW, kg/m^3, %):",
        promptType: "Tipo físico (generic, efficiency, absolute_temperature, absolute_pressure):",
        statFail: "Fallos",
        statWarn: "Advertencias",
        statSusp: "Sospechosos",
        statPass: "Conformes",
        noRulesExecuted: "No se ejecutaron reglas sobre las variables provistas.",
        possibleCausesTitle: "Causas Físicas e Ingenieriles Probables:",
        refScaleFor: "Escala de referencia para",
        metrologyDb: "Base de Datos de Metrología",
        metaResultsTitle: "Resultados de Metamorphic Probing",
        metaBaseOutput: "Salida base del modelo:",
        metaPassBadge: "INVARIANTE (PASÓ)",
        metaFailBadge: "FALLÓ INVARIANZA",
        metaBaseSI: "Valor base en SI:",
        metaPertVal: "Valor tras perturbar:",
        metaRelError: "Error relativo:",
        ruleLawLabel: "Principio Físico:",
        ruleCausesLabel: "Causas Frecuentes Detectadas:",
        sourceLabel: "Fuente:",
        termWelcome: "Escribí 'help' para ver los comandos disponibles o 'demo' para ejecutar una inspección guiada.",
        termHelpHeader: "Comandos disponibles en psc CLI:",
        termHelpCheck: "  check <case_id>       Ejecuta el chequeo de plausibilidad sobre un caso (ej: check case_efficiency_pump)",
        termHelpCases: "  cases                 Lista todos los casos curados de prueba disponibles",
        termHelpScales: "  scales [dominio]      Muestra las escalas de referencia (astrophysics, fluids, human, materials)",
        termHelpProbe: "  probe                 Ejecuta la suite de metamorphic testing sobre modelos",
        termHelpDemo: "  demo                  Ejecuta una demostración interactiva guiada",
        termHelpClear: "  clear                 Limpia la pantalla de la terminal",
        termCasesHeader: "Casos curados de prueba disponibles:",
        termCaseNotFound: "Error: Caso '{id}' no encontrado. Usá 'cases' para listar.",
        termLoadingCase: "Cargando caso: {title}...",
        termResults: "Resultados:",
        termDomainNotFound: "Dominio '{dom}' no encontrado. Opciones: astrophysics, human, fluids, materials, thermodynamics",
        termScalesFor: "Escalas de referencia para:",
        termProbe1: "Ejecutando Metamorphic Probing en modelo de gravedad con constantes hardcodeadas...",
        termProbe2: "Perturbación: m a mm -> Falla invarianza. Resultado alterado en factor 10^6.",
        termProbe3: "Detectado: constante G asume unidades implícitas de metros y kilogramos.",
        termUnknownCmd: "Comando no reconocido: '{cmd}'. Escribí 'help' para ver la lista.",
        termDemoHeader: "=== EJECUTANDO DEMOSTRACIÓN GUIADA DE PHYSICS SANITY CHECK ===",
        termDemo1: "\n1. Chequeo de caso: Bomba con rendimiento > 100%",
        termDemo2: "\n2. Chequeo de caso: Línea de succión con presión absoluta negativa",
        termDemo3: "\n3. Chequeo de caso: Velocidad transónica bajo modelo incompresible"
    },
    en: {
        pageTitle: "physics-sanity-check — Physical Plausibility & Order-of-Magnitude Validator",
        brandSubtitle: "Physical Plausibility Validator, Order-of-Magnitude Checker & Metamorphic Testing",
        viewRepo: "View Repository",
        tabAuditor: "Case Auditor",
        tabMetamorphic: "Metamorphic Lab",
        tabRules: "Rules & Principles",
        tabScales: "Reference Scales",
        tabTerminal: "CLI Terminal",
        tabManifesto: "Physics Manifesto",
        auditorTitle: "Physical Plausibility Inspector & Auditor",
        auditorSubtitle: "The calculation finished and produced a number. Does it make physical sense? Audit engineering cases, diagnose thermodynamic violations, and catch factor-of-$1000$ scale errors.",
        caseStudyCard: "Case Study",
        selectCaseLabel: "Select Curated Test Case:",
        modelContextLabel: "Model Physical Context:",
        phDomain: "Domain (e.g. fluids)",
        phSystem: "System (e.g. earth)",
        phModel: "Model (e.g. incompressible)",
        quantitiesLabel: "Problem Quantities:",
        thVariable: "Variable",
        thValue: "Value",
        thUnit: "Unit",
        thType: "Type",
        btnEvaluate: "Audit Plausibility",
        btnAddVar: "Variable",
        titleAddQ: "Add custom quantity",
        titleResetQ: "Reset variables",
        diagReportTitle: "Physical Diagnostic Report",
        waitingAudit: "Waiting for audit execution...",
        metaTitle: "Metamorphic Testing Lab (Model Probing)",
        metaSubtitle: "Traditional unit tests only check known expected values. <strong>Metamorphic Testing</strong> perturbs input units (e.g. $\\text{m} \\rightarrow \\text{mm}$) and verifies whether the model output remains physically invariant.",
        metaModelCard: "Computational Model Under Test",
        metaSelectLabel: "Select Physical-Mathematical Function:",
        metaCodeLabel: "Function Source Code:",
        btnRunMeta: "Run Metamorphic Probing",
        metaDiagCard: "Metamorphic Invariance Diagnostics",
        rulesTitle: "Catalog of Physical Rules & Limits",
        rulesSubtitle: "Physical laws define hard boundaries that no mathematical simplification or numerical solver may violate without losing physical validity.",
        scalesTitle: "Compendium of Natural Reference Scales",
        scalesSubtitle: "Curated canonical values and experimental bounds across astrophysics, human biomechanics, plant hydraulics, materials science, and thermodynamics for logarithmic order-of-magnitude ($OOM$) checks.",
        termTitle: "physics-sanity-check CLI Terminal",
        termSubtitle: "Run native psc CLI commands directly in your browser with instant diagnostic feedback.",
        phTerminal: "Type a command (e.g. demo, check case_efficiency_pump, cases, scales fluids, probe)...",
        footerTagline: "Physical Plausibility Auditor",
        footerSource: "Source Code",
        footerPortfolio: "Portfolio",
        noVarsLoaded: "No variables loaded.",
        noVarsInCase: "No variables loaded in this case.",
        varsResetToast: "Variables reset.",
        varAddedToast: "Variable '{name}' added.",
        problemHints: "Diagnostic notes:",
        deleteVarTitle: "Delete variable",
        promptName: "Physical variable name (e.g. flow_rate, temperature, pressure):",
        promptValue: "Numeric value (e.g. 100, -15, 1.4):",
        promptUnit: "Unit (e.g. m/s, Pa, kPa, bar, K, degC, kW, kg/m^3, %):",
        promptType: "Physical type (generic, efficiency, absolute_temperature, absolute_pressure):",
        statFail: "Failures",
        statWarn: "Warnings",
        statSusp: "Suspicious",
        statPass: "Passed",
        noRulesExecuted: "No rules triggered for the provided variables.",
        possibleCausesTitle: "Probable Physical & Engineering Causes:",
        refScaleFor: "Reference scale for",
        metrologyDb: "Metrology Reference Database",
        metaResultsTitle: "Metamorphic Probing Results",
        metaBaseOutput: "Base model output:",
        metaPassBadge: "INVARIANT (PASS)",
        metaFailBadge: "INVARIANCE FAILED",
        metaBaseSI: "Base value in SI:",
        metaPertVal: "Perturbed value:",
        metaRelError: "Relative error:",
        ruleLawLabel: "Physical Principle:",
        ruleCausesLabel: "Common Causes Detected:",
        sourceLabel: "Source:",
        termWelcome: "Type 'help' to list available commands or 'demo' to run a guided inspection.",
        termHelpHeader: "Available psc CLI commands:",
        termHelpCheck: "  check <case_id>       Run plausibility checks on a case (e.g. check case_efficiency_pump)",
        termHelpCases: "  cases                 List all curated test cases",
        termHelpScales: "  scales [domain]       Show reference scales (astrophysics, fluids, human, materials)",
        termHelpProbe: "  probe                 Run the metamorphic testing suite on models",
        termHelpDemo: "  demo                  Run a guided interactive demonstration",
        termHelpClear: "  clear                 Clear the terminal screen",
        termCasesHeader: "Available curated test cases:",
        termCaseNotFound: "Error: Case '{id}' not found. Run 'cases' to list all.",
        termLoadingCase: "Loading case: {title}...",
        termResults: "Results:",
        termDomainNotFound: "Domain '{dom}' not found. Options: astrophysics, human, fluids, materials, thermodynamics",
        termScalesFor: "Reference scales for:",
        termProbe1: "Running Metamorphic Probing on gravity model with hardcoded constants...",
        termProbe2: "Perturbation: m to mm -> Invariance failed. Output shifted by factor 10^6.",
        termProbe3: "Detected: constant G assumes implicit units of meters and kilograms.",
        termUnknownCmd: "Unknown command: '{cmd}'. Type 'help' to see available commands.",
        termDemoHeader: "=== RUNNING GUIDED PHYSICS SANITY CHECK DEMO ===",
        termDemo1: "\n1. Checking case: Pump with efficiency > 100%",
        termDemo2: "\n2. Checking case: Suction line with negative absolute pressure",
        termDemo3: "\n3. Checking case: Transonic velocity under incompressible model"
    }
};

function t(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.es[key] || key;
}

function renderMathSafe(el) {
    if (window.renderMathInElement && el) {
        renderMathInElement(el, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false }
            ]
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitch();
    initTabs();
    initAuditor();
    initMetamorphic();
    initRulesCatalog();
    initScalesCatalog();
    initTerminal();
    renderMathSafe(document.body);
});

function initLanguageSwitch() {
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang && lang !== currentLang) {
                setLanguage(lang);
            }
        });
    });
}

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });

    const manEs = document.getElementById('manifesto-es');
    const manEn = document.getElementById('manifesto-en');
    if (manEs && manEn) {
        manEs.style.display = lang === 'es' ? 'block' : 'none';
        manEn.style.display = lang === 'en' ? 'block' : 'none';
    }

    populateCaseSelector();
    updateCaseDescription(currentCaseId);
    renderAuditorQuantitiesTable();
    runAuditorEvaluation();
    updateMetamorphicLanguage();
    initRulesCatalog();
    initScalesCatalog();
    renderMathSafe(document.body);
}

/* =========================================================================
   TABS CONTROLLER
   ========================================================================= */
function initTabs() {
    const tabButtons = document.querySelectorAll('.nav-tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
                renderMathSafe(targetPanel);
            }
        });
    });
}

/* =========================================================================
   AUDITOR & SANITY CHECKER
   ========================================================================= */
let currentAuditorQuantities = [];
let currentContext = { domain: "thermodynamics", system: "industrial_pump", model: "steady_flow", assumptions: [] };
const sanityEngine = new SanityEngine();

function populateCaseSelector() {
    const caseSelect = document.getElementById('auditor-case-select');
    if (!caseSelect) return;
    caseSelect.innerHTML = '';
    CURATED_SANITY_CASES.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        const title = currentLang === 'en' ? (c.title_en || c.title) : c.title;
        opt.textContent = `${title} (${c.domain})`;
        caseSelect.appendChild(opt);
    });
    caseSelect.value = currentCaseId;
}

function initAuditor() {
    const caseSelect = document.getElementById('auditor-case-select');
    const btnEvaluate = document.getElementById('btn-auditor-evaluate');
    const btnAddQuantity = document.getElementById('btn-auditor-add-q');
    const btnReset = document.getElementById('btn-auditor-reset');

    populateCaseSelector();

    caseSelect.addEventListener('change', () => {
        const cId = caseSelect.value;
        if (!cId) return;
        loadCase(cId);
    });

    btnEvaluate.addEventListener('click', () => {
        runAuditorEvaluation();
    });

    btnAddQuantity.addEventListener('click', () => {
        openAddQuantityModal();
    });

    btnReset.addEventListener('click', () => {
        currentAuditorQuantities = [];
        renderAuditorQuantitiesTable();
        document.getElementById('auditor-results-container').innerHTML = `<p class="text-muted">${t('noVarsLoaded')}</p>`;
        showToast(t('varsResetToast'), "info");
    });

    loadCase('case_efficiency_pump');
}

function updateCaseDescription(caseId) {
    const found = CURATED_SANITY_CASES.find(c => c.id === caseId);
    const descBox = document.getElementById('auditor-case-description');
    if (!found || !descBox) return;

    const title = currentLang === 'en' ? (found.title_en || found.title) : found.title;
    const desc = currentLang === 'en' ? (found.description_en || found.description) : found.description;
    const diag = currentLang === 'en' ? (found.diagnosis_en || found.diagnosis) : found.diagnosis;

    descBox.innerHTML = `
        <div class="case-desc-box">
            <h4><i class="fas fa-stethoscope"></i> ${title}</h4>
            <p>${desc}</p>
            <div class="case-diagnosis-hint">
                <i class="fas fa-lightbulb"></i> <strong>${t('problemHints')}</strong> ${diag}
            </div>
        </div>
    `;
}

function loadCase(caseId) {
    const found = CURATED_SANITY_CASES.find(c => c.id === caseId);
    if (!found) return;
    currentCaseId = caseId;

    currentContext = {
        domain: found.domain,
        system: found.system,
        model: found.model,
        assumptions: found.assumptions || []
    };

    currentAuditorQuantities = JSON.parse(JSON.stringify(found.quantities));

    document.getElementById('ctx-domain').value = currentContext.domain;
    document.getElementById('ctx-system').value = currentContext.system || '';
    document.getElementById('ctx-model').value = currentContext.model || '';

    updateCaseDescription(caseId);
    renderAuditorQuantitiesTable();
    runAuditorEvaluation();
}

function renderAuditorQuantitiesTable() {
    const container = document.getElementById('auditor-quantities-table-body');
    if (!container) return;

    if (currentAuditorQuantities.length === 0) {
        container.innerHTML = `<tr><td colspan="5" class="text-center text-muted">${t('noVarsInCase')}</td></tr>`;
        return;
    }

    let html = '';
    currentAuditorQuantities.forEach((q, idx) => {
        const qDesc = currentLang === 'en' ? (q.desc_en || q.desc || '') : (q.desc || '');
        html += `
            <tr>
                <td><strong>${q.name}</strong><div class="text-dim text-xs">${qDesc}</div></td>
                <td>
                    <input type="number" step="any" class="table-inline-input" value="${q.value}" onchange="updateQuantityValue(${idx}, this.value)">
                </td>
                <td>
                    <input type="text" class="table-inline-input unit-input" value="${q.unit}" onchange="updateQuantityUnit(${idx}, this.value)">
                </td>
                <td>
                    <span class="phys-type-tag">${q.phys_type || 'generic'}</span>
                </td>
                <td class="text-right">
                    <button type="button" class="btn-icon-danger" onclick="removeQuantity(${idx})" title="${t('deleteVarTitle')}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    container.innerHTML = html;
}

window.updateQuantityValue = (idx, val) => {
    currentAuditorQuantities[idx].value = parseFloat(val);
};

window.updateQuantityUnit = (idx, unit) => {
    currentAuditorQuantities[idx].unit = unit.trim();
};

window.removeQuantity = (idx) => {
    currentAuditorQuantities.splice(idx, 1);
    renderAuditorQuantitiesTable();
    runAuditorEvaluation();
};

function openAddQuantityModal() {
    const name = prompt(t('promptName'));
    if (!name) return;
    const valStr = prompt(t('promptValue'), "1.0");
    if (valStr === null) return;
    const unit = prompt(t('promptUnit'), "m/s");
    if (unit === null) return;
    const physType = prompt(t('promptType'), "generic");

    currentAuditorQuantities.push({
        name: name.trim(),
        value: parseFloat(valStr),
        unit: unit.trim(),
        phys_type: physType.trim(),
        is_absolute: physType.includes('absolute')
    });

    renderAuditorQuantitiesTable();
    runAuditorEvaluation();
    showToast(t('varAddedToast').replace('{name}', name), "success");
}

function runAuditorEvaluation() {
    currentContext.domain = document.getElementById('ctx-domain').value.trim();
    currentContext.system = document.getElementById('ctx-system').value.trim();
    currentContext.model = document.getElementById('ctx-model').value.trim();

    const report = sanityEngine.evaluateCase(currentContext, currentAuditorQuantities, currentLang);
    renderAuditorResults(report);
}

function renderAuditorResults(report) {
    const container = document.getElementById('auditor-results-container');
    const summaryContainer = document.getElementById('auditor-summary-stats');

    summaryContainer.innerHTML = `
        <span class="stat-badge badge-fail"><i class="fas fa-times-circle"></i> ${report.summary.FAIL} ${t('statFail')}</span>
        <span class="stat-badge badge-warning"><i class="fas fa-exclamation-triangle"></i> ${report.summary.WARNING} ${t('statWarn')}</span>
        <span class="stat-badge badge-suspicious"><i class="fas fa-question-circle"></i> ${report.summary.SUSPICIOUS} ${t('statSusp')}</span>
        <span class="stat-badge badge-pass"><i class="fas fa-check-circle"></i> ${report.summary.PASS} ${t('statPass')}</span>
    `;

    if (report.results.length === 0) {
        container.innerHTML = `<p class="text-muted">${t('noRulesExecuted')}</p>`;
        return;
    }

    let html = '';
    report.results.forEach(res => {
        const sevClass = `card-sev-${res.severity.toLowerCase()}`;
        const icon = res.severity === 'FAIL' ? 'fa-times-circle' :
                     (res.severity === 'WARNING' ? 'fa-exclamation-triangle' :
                     (res.severity === 'SUSPICIOUS' ? 'fa-question-circle' : 'fa-check-circle'));

        html += `
            <div class="sanity-alert-card ${sevClass}">
                <div class="alert-card-header">
                    <span class="sev-tag sev-${res.severity.toLowerCase()}">
                        <i class="fas ${icon}"></i> ${res.severity}
                    </span>
                    <span class="rule-id-tag">${res.ruleId}</span>
                    <strong class="rule-name-text">${res.ruleName}</strong>
                </div>
                <div class="alert-message">
                    ${res.message}
                </div>
        `;

        if (res.possibleCauses && res.possibleCauses.length > 0) {
            html += `
                <div class="possible-causes-box">
                    <div class="causes-title"><i class="fas fa-wrench"></i> ${t('possibleCausesTitle')}</div>
                    <ul>
                        ${res.possibleCauses.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        html += `</div>`;
    });

    container.innerHTML = html;

    const oomResult = report.results.find(r => r.ruleId === 'OOM-CHECK-001' && r.data?.refValue);
    const logContainer = document.getElementById('auditor-log-scale-box');
    if (oomResult && logContainer) {
        const qName = Object.keys(report.quantities).find(k => k.includes('velocity') || k.includes('radius') || k.includes('mass') || k.includes('stress')) || Object.keys(report.quantities)[0];
        const q = report.quantities[qName];
        if (q) {
            LogScaleRenderer.renderLogScale('auditor-log-scale-box', q.value, oomResult.data.refUnit, {
                value: oomResult.data.refValue,
                desc: `${t('refScaleFor')} ${currentContext.system || currentContext.domain}`,
                source: t('metrologyDb')
            }, "", currentLang);
        }
    } else if (logContainer) {
        logContainer.innerHTML = '';
    }

    renderMathSafe(container);
}

/* =========================================================================
   METAMORPHIC TESTING LAB
   ========================================================================= */
let metaUpdateFn = null;
let metaRunFn = null;

function updateMetamorphicLanguage() {
    if (metaUpdateFn) metaUpdateFn();
    if (metaRunFn) metaRunFn();
}

function initMetamorphic() {
    const selectModel = document.getElementById('meta-model-select');
    const btnRunMeta = document.getElementById('btn-meta-run');
    const resultsContainer = document.getElementById('meta-results-container');
    const codeDisplay = document.getElementById('meta-code-display');

    const MODELS = {
        gravity_buggy: {
            option_es: "Ley de Gravitación de Newton (Constantes Hardcodeadas sin Unidades)",
            option_en: "Newton's Law of Gravitation (Hardcoded Constants Without Units)",
            code_es: `// Modelo con error de constantes con unidades implícitas
function calcularGravedad(m1, m2, r) {
    const G = 6.674e-11; // Asume N·m²/kg² pero sin conversión!
    const f = G * m1.value * m2.value / (r.value ** 2);
    return { force: { value: f, unit: "N" } };
}`,
            code_en: `// Buggy model with implicit-unit hardcoded constant
function computeGravity(m1, m2, r) {
    const G = 6.674e-11; // Assumes N·m²/kg² without unit conversion!
    const f = G * m1.value * m2.value / (r.value ** 2);
    return { force: { value: f, unit: "N" } };
}`,
            fn: (inputs) => {
                const G = 6.674e-11;
                const f = G * inputs.m1.value * inputs.m2.value / (inputs.r.value ** 2);
                return { force: { value: f, unit: "N" } };
            },
            inputs: {
                m1: { value: 5.972e24, unit: "kg", name: "m1" },
                m2: { value: 75.0, unit: "kg", name: "m2" },
                r: { value: 6371000.0, unit: "m", name: "r" }
            },
            perturbations: [
                { name: "Longitud: metros -> milímetros (r en mm)", name_en: "Length: meters -> millimeters (r in mm)", targetUnits: { r: "mm" } },
                { name: "Masa: kilogramos -> gramos (m2 en g)", name_en: "Mass: kilograms -> grams (m2 in g)", targetUnits: { m2: "g" } },
                { name: "Masa: kilogramos -> libras (m2 en lb)", name_en: "Mass: kilograms -> pounds (m2 in lb)", targetUnits: { m2: "lb" } }
            ]
        },
        gravity_robust: {
            option_es: "Ley de Gravitación de Newton (Robusto con Normalización a SI)",
            option_en: "Newton's Law of Gravitation (Robust with SI Normalization)",
            code_es: `// Modelo robusto con normalización estricta a SI
function calcularGravedadRobusto(m1, m2, r) {
    const G = 6.674e-11;
    const m1_kg = UnitConverter.convert(m1.value, m1.unit, "kg");
    const m2_kg = UnitConverter.convert(m2.value, m2.unit, "kg");
    const r_m = UnitConverter.convert(r.value, r.unit, "m");
    const f = G * m1_kg * m2_kg / (r_m ** 2);
    return { force: { value: f, unit: "N" } };
}`,
            code_en: `// Robust model with strict SI normalization
function computeGravityRobust(m1, m2, r) {
    const G = 6.674e-11;
    const m1_kg = UnitConverter.convert(m1.value, m1.unit, "kg");
    const m2_kg = UnitConverter.convert(m2.value, m2.unit, "kg");
    const r_m = UnitConverter.convert(r.value, r.unit, "m");
    const f = G * m1_kg * m2_kg / (r_m ** 2);
    return { force: { value: f, unit: "N" } };
}`,
            fn: (inputs) => {
                const G = 6.674e-11;
                const m1_kg = UnitConverter.convert(inputs.m1.value, inputs.m1.unit, "kg");
                const m2_kg = UnitConverter.convert(inputs.m2.value, inputs.m2.unit, "kg");
                const r_m = UnitConverter.convert(inputs.r.value, inputs.r.unit, "m");
                const f = G * m1_kg * m2_kg / (r_m ** 2);
                return { force: { value: f, unit: "N" } };
            },
            inputs: {
                m1: { value: 5.972e24, unit: "kg", name: "m1" },
                m2: { value: 75.0, unit: "kg", name: "m2" },
                r: { value: 6371000.0, unit: "m", name: "r" }
            },
            perturbations: [
                { name: "Longitud: metros -> milímetros (r en mm)", name_en: "Length: meters -> millimeters (r in mm)", targetUnits: { r: "mm" } },
                { name: "Masa: kilogramos -> gramos (m2 en g)", name_en: "Mass: kilograms -> grams (m2 in g)", targetUnits: { m2: "g" } },
                { name: "Masa: kilogramos -> libras (m2 en lb)", name_en: "Mass: kilograms -> pounds (m2 in lb)", targetUnits: { m2: "lb" } }
            ]
        },
        bernoulli_buggy: {
            option_es: "Presión Dinámica de Bernoulli (Confunde km/h con m/s)",
            option_en: "Bernoulli Dynamic Pressure (Confuses km/h with m/s)",
            code_es: `// Presión dinámica q = 0.5 * rho * v^2
function presionDinamica(rho, v) {
    // BUG: Asume que la velocidad v viene en m/s sin comprobar!
    const q = 0.5 * rho.value * (v.value ** 2);
    return { dynamic_pressure: { value: q, unit: "Pa" } };
}`,
            code_en: `// Dynamic pressure q = 0.5 * rho * v^2
function dynamicPressure(rho, v) {
    // BUG: Assumes velocity v is always in m/s without converting!
    const q = 0.5 * rho.value * (v.value ** 2);
    return { dynamic_pressure: { value: q, unit: "Pa" } };
}`,
            fn: (inputs) => {
                const q = 0.5 * inputs.rho.value * (inputs.v.value ** 2);
                return { dynamic_pressure: { value: q, unit: "Pa" } };
            },
            inputs: {
                rho: { value: 1.204, unit: "kg/m^3", name: "rho" },
                v: { value: 27.78, unit: "m/s", name: "v" }
            },
            perturbations: [
                { name: "Velocidad: m/s -> km/h (v en km/h)", name_en: "Velocity: m/s -> km/h (v in km/h)", targetUnits: { v: "km/h" } },
                { name: "Velocidad: m/s -> nudos (v en knot)", name_en: "Velocity: m/s -> knots (v in knot)", targetUnits: { v: "knot" } }
            ]
        }
    };

    function updateModel() {
        Array.from(selectModel.options).forEach(opt => {
            const m = MODELS[opt.value];
            if (m) opt.textContent = currentLang === 'en' ? m.option_en : m.option_es;
        });
        const mKey = selectModel.value;
        const model = MODELS[mKey];
        if (!model) return;
        codeDisplay.textContent = currentLang === 'en' ? model.code_en : model.code_es;
    }

    function runMeta() {
        const mKey = selectModel.value;
        const model = MODELS[mKey];
        if (!model) return;

        const res = MetamorphicTester.testModel(model.fn, model.inputs, model.perturbations, currentLang);
        let html = `
            <div class="meta-report-header">
                <h4><i class="fas fa-vial"></i> ${t('metaResultsTitle')}</h4>
                <p>${t('metaBaseOutput')} <strong>${res.baseOutput.force ? res.baseOutput.force.value.toFixed(2) + ' N' : res.baseOutput.dynamic_pressure.value.toFixed(2) + ' Pa'}</strong></p>
            </div>
            <div class="meta-cases-grid">
        `;

        res.results.forEach(r => {
            const isPass = r.passed;
            const badgeClass = isPass ? "meta-pass" : "meta-fail";
            const icon = isPass ? "fa-check-circle" : "fa-times-circle";

            html += `
                <div class="meta-case-card ${badgeClass}">
                    <div class="meta-case-title">
                        <i class="fas ${icon}"></i> <strong>${r.name}</strong>
                        <span class="meta-tag ${badgeClass}">${isPass ? t('metaPassBadge') : t('metaFailBadge')}</span>
                    </div>
                    <p class="meta-msg">${r.message}</p>
            `;

            if (r.comparison) {
                html += `<div class="meta-comp-details">`;
                for (const [k, comp] of Object.entries(r.comparison)) {
                    html += `
                        <div class="comp-row">
                            <span>${t('metaBaseSI')} <strong>${comp.baseVal.toExponential(4)}</strong></span>
                            <span>${t('metaPertVal')} <strong>${comp.pertVal.toExponential(4)}</strong></span>
                            <span>${t('metaRelError')} <strong>${(comp.relError * 100).toFixed(2)}%</strong></span>
                        </div>
                    `;
                }
                html += `</div>`;
            }

            html += `</div>`;
        });

        html += `</div>`;
        resultsContainer.innerHTML = html;
    }

    metaUpdateFn = updateModel;
    metaRunFn = runMeta;

    selectModel.addEventListener('change', updateModel);
    btnRunMeta.addEventListener('click', runMeta);

    updateModel();
    runMeta();
}

/* =========================================================================
   CATÁLOGO DE REGLAS DE PLAUSIBILIDAD
   ========================================================================= */
function initRulesCatalog() {
    const container = document.getElementById('rules-catalog-cards');
    if (!container) return;

    const isEn = currentLang === 'en';
    let html = '';
    SANITY_RULES_CATALOG.forEach(r => {
        const name = isEn ? (r.name_en || r.name) : r.name;
        const domain = isEn ? (r.domain_en || r.domain) : r.domain;
        const desc = isEn ? (r.description_en || r.description) : r.description;
        const law = isEn ? (r.physicalLaw_en || r.physicalLaw) : r.physicalLaw;
        const causes = isEn ? (r.possibleCauses_en || r.possibleCauses) : r.possibleCauses;

        html += `
            <div class="rule-catalog-card">
                <div class="rule-cat-header">
                    <span class="rule-id-pill">${r.id}</span>
                    <span class="rule-domain-tag">${domain}</span>
                </div>
                <h4 class="rule-title">${name}</h4>
                <p class="rule-desc">${desc}</p>
                <div class="rule-law-box"><i class="fas fa-balance-scale"></i> <strong>${t('ruleLawLabel')}</strong> ${law}</div>
                <div class="rule-causes-list">
                    <strong>${t('ruleCausesLabel')}</strong>
                    <ul>
                        ${causes.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

/* =========================================================================
   COMPENDIO DE ESCALAS DE REFERENCIA
   ========================================================================= */
function initScalesCatalog() {
    const container = document.getElementById('scales-catalog-container');
    if (!container) return;

    const isEn = currentLang === 'en';
    let html = '';
    for (const [domainKey, domain] of Object.entries(REFERENCE_SCALES)) {
        const dName = isEn ? (domain.name_en || domain.name) : domain.name;
        html += `
            <div class="scales-domain-section">
                <h3 class="domain-title"><i class="fas fa-layer-group"></i> ${dName}</h3>
                <div class="scales-grid">
        `;

        for (const [sKey, s] of Object.entries(domain.scales)) {
            const sDesc = isEn ? (s.desc_en || s.desc) : s.desc;
            const sSource = isEn ? (s.source_en || s.source) : s.source;
            html += `
                <div class="scale-card">
                    <div class="scale-key"><code>${sKey}</code></div>
                    <div class="scale-val">${s.value.toLocaleString()} <span class="unit-text">${s.unit}</span></div>
                    <div class="scale-desc">${sDesc}</div>
                    <div class="scale-source text-dim"><i class="fas fa-book"></i> ${t('sourceLabel')} ${sSource}</div>
                </div>
            `;
        }

        html += `
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
}

/* =========================================================================
   TERMINAL CLI INTERACTIVO
   ========================================================================= */
function initTerminal() {
    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const history = [];
    let historyIdx = -1;

    printToTerminal("physics-sanity-check CLI Web Terminal Simulator [v2.1.0]", "term-header");
    printToTerminal(t('termWelcome'), "term-muted");
    printToTerminal("");

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = input.value.trim();
            if (cmd) {
                history.push(cmd);
                historyIdx = history.length;
                printToTerminal(`$ psc ${cmd}`, "term-cmd");
                executeCommand(cmd);
                input.value = '';
            }
        } else if (e.key === 'ArrowUp') {
            if (historyIdx > 0) {
                historyIdx--;
                input.value = history[historyIdx];
            }
        } else if (e.key === 'ArrowDown') {
            if (historyIdx < history.length - 1) {
                historyIdx++;
                input.value = history[historyIdx];
            } else {
                historyIdx = history.length;
                input.value = '';
            }
        }
    });

    function printToTerminal(text, className = "term-line") {
        const line = document.createElement('div');
        line.className = className;
        line.textContent = text;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
    }

    function executeCommand(fullCmd) {
        const parts = fullCmd.split(' ').map(s => s.trim()).filter(s => s.length > 0);
        const cmd = parts[0];
        const args = parts.slice(1);
        const isEn = currentLang === 'en';

        switch (cmd) {
            case 'help':
                printToTerminal(t('termHelpHeader'));
                printToTerminal(t('termHelpCheck'));
                printToTerminal(t('termHelpCases'));
                printToTerminal(t('termHelpScales'));
                printToTerminal(t('termHelpProbe'));
                printToTerminal(t('termHelpDemo'));
                printToTerminal(t('termHelpClear'));
                break;

            case 'clear':
                output.innerHTML = '';
                break;

            case 'cases':
                printToTerminal(t('termCasesHeader'));
                CURATED_SANITY_CASES.forEach(c => {
                    const title = isEn ? (c.title_en || c.title) : c.title;
                    printToTerminal(`  - ${c.id.padEnd(28)} : ${title}`);
                });
                break;

            case 'check': {
                const cId = args[0] || 'case_efficiency_pump';
                const found = CURATED_SANITY_CASES.find(c => c.id === cId || c.id.includes(cId));
                if (!found) {
                    printToTerminal(t('termCaseNotFound').replace('{id}', cId), "term-error");
                    return;
                }
                const title = isEn ? (found.title_en || found.title) : found.title;
                printToTerminal(t('termLoadingCase').replace('{title}', title), "term-info");
                const rep = sanityEngine.evaluateCase({ domain: found.domain, system: found.system, model: found.model }, found.quantities, currentLang);
                printToTerminal(`${t('termResults')} FAIL=${rep.summary.FAIL}, WARNING=${rep.summary.WARNING}, SUSPICIOUS=${rep.summary.SUSPICIOUS}, PASS=${rep.summary.PASS}`);
                rep.results.forEach(r => {
                    if (r.severity === 'FAIL') printToTerminal(`[FAIL] ${r.ruleId}: ${r.message}`, "term-error");
                    else if (r.severity === 'WARNING') printToTerminal(`[WARN] ${r.ruleId}: ${r.message}`, "term-warning");
                    else if (r.severity === 'SUSPICIOUS') printToTerminal(`[SUSP] ${r.ruleId}: ${r.message}`, "term-warning");
                    else printToTerminal(`[PASS] ${r.ruleId}: ${r.message}`, "term-success");
                });
                break;
            }

            case 'scales': {
                const dom = args[0] || 'fluids';
                const d = REFERENCE_SCALES[dom];
                if (!d) {
                    printToTerminal(t('termDomainNotFound').replace('{dom}', dom), "term-error");
                    return;
                }
                const dName = isEn ? (d.name_en || d.name) : d.name;
                printToTerminal(`${t('termScalesFor')} ${dName}`);
                for (const [k, s] of Object.entries(d.scales)) {
                    const sDesc = isEn ? (s.desc_en || s.desc) : s.desc;
                    printToTerminal(`  ${k.padEnd(25)} = ${s.value} ${s.unit} (${sDesc})`);
                }
                break;
            }

            case 'probe':
                printToTerminal(t('termProbe1'));
                printToTerminal(t('termProbe2'), "term-error");
                printToTerminal(t('termProbe3'), "term-warning");
                break;

            case 'demo':
                runDemo();
                break;

            default:
                printToTerminal(t('termUnknownCmd').replace('{cmd}', cmd), "term-error");
                break;
        }
        printToTerminal("");
    }

    function runDemo() {
        printToTerminal(t('termDemoHeader'), "term-header");
        setTimeout(() => {
            printToTerminal(t('termDemo1'));
            executeCommand("check case_efficiency_pump");
        }, 600);
        setTimeout(() => {
            printToTerminal(t('termDemo2'));
            executeCommand("check case_negative_pressure");
        }, 1400);
        setTimeout(() => {
            printToTerminal(t('termDemo3'));
            executeCommand("check case_transonic_incompressible");
        }, 2200);
    }
}

/* =========================================================================
   TOAST NOTIFICATIONS
   ========================================================================= */
function showToast(message, type = "info") {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast-item toast-${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : (type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle');
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
