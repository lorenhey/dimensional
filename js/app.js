/**
 * dimensional — Controlador principal de la interfaz web (ES / EN).
 * Main controller for the bilingual static web interface (ES / EN).
 * Dominio público / Public domain — CC0 1.0 Universal.
 */

const LANG_STORAGE_KEY = 'dimensional-lang';
const THEME_STORAGE_KEY = 'dimensional-theme';

window.DIMENSIONAL_LANG = 'es';

const I18N_EN = {
    'page.title': 'dimensional — Dimensional analysis and physical similarity engine',
    'header.desc': 'Exact dimensional algebra over ℚ, Buckingham Π theorem, homogeneity, and scaling laws.',
    'header.langAria': 'Language',
    'header.langLabel': 'Language:',
    'header.themeAria': 'Visual theme',
    'header.themeLabel': 'Theme:',
    'header.themeSystem': 'System',
    'header.themeLight': 'Light',
    'header.themeDark': 'Dark',
    'header.repoLink': 'GitHub Repository',
    'nav.sidebarAria': 'Tools index',
    'nav.sectionsAria': 'Sections',
    'nav.heading': 'Contents',
    'nav.pi': '1. Buckingham Π Theorem',
    'nav.checker': '2. Homogeneity & Expressions',
    'nav.similarity': '3. Similarity & Scaling',
    'nav.synthesizer': '4. Power-Law Synthesis',
    'nav.catalog': '5. Dimensionless Catalog',
    'nav.theory': '6. Theory & CLI',
    'si.aria': 'SI dimensional basis',
    'si.heading': 'SI Base (7 dimensions)',
    'si.M': 'Mass (kg)',
    'si.L': 'Length (m)',
    'si.T': 'Time (s)',
    'si.Theta': 'Temperature (K)',
    'si.I': 'Current (A)',
    'si.N': 'Substance (mol)',
    'si.J': 'Luminous int. (cd)',
    'pi.title': '1. Buckingham Π Theorem and Nullspace',
    'pi.lead': 'Builds the dimensional matrix <var>D</var> ∈ ℚ<sup><var>m</var>×<var>n</var></sup>, computes its reduced row echelon form (RREF) via exact Gauss-Jordan elimination, and extracts an irreducible integer basis of ker(<var>D</var>) to yield <var>k</var> = <var>n</var> − <var>r</var> independent dimensionless groups.',
    'pi.legend': 'Variable system definition',
    'pi.presetLabel': 'Reference case',
    'pi.presetManual': '— Manual selection —',
    'pi.addQtyLabel': 'Add quantity from catalog',
    'pi.addBtn': 'Add',
    'pi.resetBtn': 'Clear',
    'pi.activeVarsLabel': 'Active variables in analysis',
    'pi.resGroups': 'Independent dimensionless groups',
    'pi.resMatrix': 'Dimensional matrix <var>D</var>',
    'pi.resRref': 'Gauss-Jordan reduction (RREF) and derivation',
    'checker.title': '2. Dimensional Homogeneity and Expression Evaluation',
    'checker.lead': 'Enter an equation containing <code>=</code> to check Fourier\'s principle of homogeneity (and obtain the missing dimensional factor if inconsistent), or a standalone expression to determine its dimension and match dimensionless groups algebraically. Supports <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>^</code> (with rational exponents such as <code>^(1/2)</code>), and <code>sqrt(...)</code>.',
    'checker.legend': 'Equation or expression',
    'checker.inputLabel': 'Algebraic input',
    'checker.placeholder': 'e.g.: F = m * a  |  rho * v^2 * A  |  v / sqrt(g * L)',
    'checker.runBtn': 'Evaluate',
    'checker.examplesLabel': 'Examples:',
    'checker.exInconsistent': 'Inconsistent (E = m·v)',
    'checker.exBadSum': 'Incompatible sum',
    'checker.exExplain': 'Explain: ρ·v²·A',
    'checker.exRecFr': 'Recognize: v/√(gL)',
    'checker.exRecRe': 'Recognize: μ/(ρvL)',
    'checker.resTitle': 'Dimensional diagnostic',
    'sim.title': '3. Physical Similarity and Scaling Laws',
    'sim.lead': 'Determines kinematic and dynamic scale factors between model and prototype (<var>λ</var><sub>X</sub> = <var>X</var><sub>m</sub> / <var>X</var><sub>p</sub>) by enforcing a similarity criterion and checking conflicts with concurrent dimensionless groups.',
    'sim.legend': 'Test parameters (model / prototype)',
    'sim.criterionLabel': 'Governing similarity criterion',
    'sim.optFroude': 'Froude (Fr) — free surface, open channels, naval hydrodynamics',
    'sim.optReynolds': 'Reynolds (Re) — internal flow, submerged bodies, incompressible aerodynamics',
    'sim.optMach': 'Mach (Ma) — compressible, transonic, and supersonic flow',
    'sim.lambdaL': 'Geometric scale λ<sub>L</sub> = L<sub>m</sub>/L<sub>p</sub>',
    'sim.lambdaRho': 'Density λ<sub>ρ</sub> = ρ<sub>m</sub>/ρ<sub>p</sub>',
    'sim.lambdaG': 'Gravity λ<sub>g</sub> = g<sub>m</sub>/g<sub>p</sub>',
    'sim.lambdaMu': 'Viscosity λ<sub>μ</sub> = μ<sub>m</sub>/μ<sub>p</sub>',
    'sim.solveBtn': 'Compute scale factors',
    'sim.resTitle': 'Scale factors table and conflicts',
    'synth.title': '4. Power-Law Synthesis',
    'synth.lead': 'Solves the exact rational exponents of a monomial relation <var>Y</var> = <var>C</var> · <var>X</var><sub>1</sub><sup><var>a</var><sub>1</sub></sup> · <var>X</var><sub>2</sub><sup><var>a</var><sub>2</sub></sup> · … compatible with the dimensions of the target variable and the chosen basis variables.',
    'synth.legend': 'Target variable and basis',
    'synth.presetsLabel': 'Classic cases:',
    'synth.targetLabel': 'Target variable (<var>Y</var>)',
    'synth.basisLabel': 'Add basis variable (<var>X</var><sub>i</sub>)',
    'synth.addBtn': 'Add',
    'synth.selectedBasisLabel': 'Selected basis variables',
    'synth.solveBtn': 'Solve exponents',
    'synth.resTitle': 'Resulting monomial law',
    'catalog.title': '5. Dimensionless Numbers Catalog',
    'catalog.lead': 'Reference library used by the algebraic Π-group recognizer. Includes definition, ratio of forces or rates, physical interpretation, asymptotic regimes, and historical source.',
    'catalog.legend': 'Filter',
    'catalog.searchLabel': 'Search by name, symbol, or phenomenon',
    'catalog.searchPlaceholder': 'e.g.: Re, Froude, convection, boundary layer...',
    'catalog.domainLabel': 'Physical domain',
    'catalog.allDomains': 'All domains',
    'theory.title': '6. Mathematical Foundations and CLI Usage',
    'theory.intro': 'Unlike IEEE 754 floating-point calculations—where rounding can corrupt the numerical rank of an ill-conditioned matrix—<code>dimensional</code> operates with exact rational arithmetic over ℚ (<code>BigInt</code> in the browser and <code>sympy.Rational</code> in the Python package). Both the algebraic rank and the nullspace basis are exact.',
    'theory.h1': '6.1 Fourier\'s Principle of Homogeneity (1822)',
    'theory.p1': 'In <em>Théorie analytique de la chaleur</em>, Joseph Fourier established that every physically valid equation must be dimensionally homogeneous: every term in a sum or difference must share the exact same dimensional exponent vector, and both sides of an equality must match. In the International System basis, every quantity <var>Q</var> has dimension:',
    'theory.h2': '6.2 Vaschy–Buckingham Π Theorem (1892, 1914)',
    'theory.p2': 'If a physical phenomenon relates <var>n</var> dimensional quantities {<var>q</var><sub>1</sub>, …, <var>q</var><sub>n</sub>} through a homogeneous equation Φ(<var>q</var><sub>1</sub>, …, <var>q</var><sub>n</sub>) = 0 and the dimensional matrix <var>D</var> ∈ ℚ<sup><var>m</var>×<var>n</var></sup> has rank <var>r</var> = rank(<var>D</var>), then the relation is equivalent to a function of exactly <var>k</var> = <var>n</var> − <var>r</var> independent dimensionless groups:',
    'theory.h3': '6.3 Nullspace ker(<var>D</var>) and Non-Uniqueness of the Basis',
    'theory.p3a': 'A monomial product Π = <var>q</var><sub>1</sub><sup><var>x</var><sub>1</sub></sup> · … · <var>q</var><sub>n</sub><sup><var>x</var><sub>n</sub></sup> is dimensionless if and only if the exponent vector <strong>x</strong> satisfies the homogeneous linear system:',
    'theory.m3': '<var>D</var> · <strong>x</strong> = <strong>0</strong> &emsp; ⇔ &emsp; <strong>x</strong> ∈ ker(<var>D</var>), &emsp; dim(ker(<var>D</var>)) = <var>n</var> − rank(<var>D</var>)',
    'theory.p3b': 'Exact Gauss-Jordan reduction identifies pivot and free variables. Each basis vector is scaled by the LCM of its denominators and divided by the GCD of its numerators to obtain coprime integer exponents. This basis is not unique: any invertible change of basis over the exponents generates another valid set of Π groups.',
    'theory.h4': '6.4 Scope and Limits of Dimensional Analysis',
    'theory.li1': 'It does not determine dimensionless numerical constants (such as the 2π factor in the simple pendulum or the 1/2 factor in dynamic pressure).',
    'theory.li2': 'It does not determine the functional form Φ(Π<sub>2</sub>, …) when more than one independent group exists.',
    'theory.li3': 'The validity of the result depends entirely on the initial variable list omitting no relevant physical parameter and including no coupled spurious quantities.',
    'theory.h5': '6.5 Froude–Reynolds Incompatibility in Model Testing',
    'theory.p5': 'In free-surface hydrodynamics, simultaneously preserving <var>Fr</var><sub>m</sub> = <var>Fr</var><sub>p</sub> and <var>Re</var><sub>m</sub> = <var>Re</var><sub>p</sub> with the same fluid (<var>λ</var><sub>ν</sub> = 1) under the same gravity (<var>λ</var><sub>g</sub> = 1) enforces √<var>λ</var><sub>L</sub> = 1 / <var>λ</var><sub>L</sub>, whose only positive real solution is <var>λ</var><sub>L</sub> = 1 (full scale). Naval model tests use William Froude\'s decomposition (<var>C</var><sub>T</sub> = <var>C</var><sub>F</sub>(<var>Re</var>) + <var>C</var><sub>W</sub>(<var>Fr</var>)).',
    'theory.h6': '6.6 Python CLI Reference',
    'theory.p6': 'The Python package includes a symbolic engine (<code>sympy</code>), YAML catalog, local Streamlit view, and command-line interface runnable with <code>uv</code>:',
    'footer.license': '<strong>dimensional</strong> — Original work dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0 1.0 Universal</a> (<a href="https://github.com/lorenhey/dimensional/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">LICENSE</a>). External dependencies of the Python package (SymPy, Pint, Pydantic, Typer, Rich, PyYAML, Streamlit) retain their original licenses.',
    'footer.sourceLink': 'Source code'
};

const esDomCache = {
    title: '',
    text: new Map(),
    html: new Map(),
    placeholder: new Map(),
    aria: new Map()
};

const langRefreshCallbacks = [];

function uiText(es, en) {
    return window.DIMENSIONAL_LANG === 'en' ? en : es;
}

function qName(q) {
    if (!q) return '';
    return window.DIMENSIONAL_LANG === 'en' && q.nameEn ? q.nameEn : q.name;
}

function captureOriginalSpanishDom() {
    esDomCache.title = document.title;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        esDomCache.text.set(el, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        esDomCache.html.set(el, el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        esDomCache.placeholder.set(el, el.getAttribute('placeholder') || '');
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        esDomCache.aria.set(el, el.getAttribute('aria-label') || '');
    });
}

function readSavedLang() {
    try {
        const params = new URLSearchParams(window.location.search);
        const qLang = params.get('lang');
        if (qLang === 'en' || qLang === 'es') return qLang;
    } catch (_) { /* noop */ }
    try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (saved === 'en' || saved === 'es') return saved;
    } catch (_) { /* noop */ }
    return 'es';
}

function applyStaticDomLang(lang) {
    const isEn = lang === 'en';
    document.documentElement.lang = lang;
    document.title = isEn ? I18N_EN['page.title'] : esDomCache.title;

    esDomCache.text.forEach((esVal, el) => {
        const key = el.getAttribute('data-i18n');
        el.textContent = (isEn && I18N_EN[key] !== undefined) ? I18N_EN[key] : esVal;
    });
    esDomCache.html.forEach((esVal, el) => {
        const key = el.getAttribute('data-i18n-html');
        el.innerHTML = (isEn && I18N_EN[key] !== undefined) ? I18N_EN[key] : esVal;
    });
    esDomCache.placeholder.forEach((esVal, el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', (isEn && I18N_EN[key] !== undefined) ? I18N_EN[key] : esVal);
    });
    esDomCache.aria.forEach((esVal, el) => {
        const key = el.getAttribute('data-i18n-aria');
        el.setAttribute('aria-label', (isEn && I18N_EN[key] !== undefined) ? I18N_EN[key] : esVal);
    });

    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
        const isCurrent = btn.getAttribute('data-lang-choice') === lang;
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        btn.classList.toggle('is-active', isCurrent);
    });
}

function setLanguage(lang, persist) {
    const normalized = lang === 'en' ? 'en' : 'es';
    window.DIMENSIONAL_LANG = normalized;
    if (persist) {
        try {
            localStorage.setItem(LANG_STORAGE_KEY, normalized);
        } catch (_) { /* noop */ }
    }
    applyStaticDomLang(normalized);
    langRefreshCallbacks.forEach(fn => fn(normalized));
}

function initLanguage() {
    captureOriginalSpanishDom();
    const initial = readSavedLang();
    window.DIMENSIONAL_LANG = initial;
    applyStaticDomLang(initial);

    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
            const choice = btn.getAttribute('data-lang-choice');
            setLanguage(choice, true);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initTheme();
    initNavigation();
    initLab();
    initChecker();
    initSimilarity();
    initSynthesizer();
    initCatalog();
});

/* =========================================================================
   TEMA / THEME: SISTEMA (DEFAULT) / CLARO / OSCURO
   ========================================================================= */
function initTheme() {
    const buttons = document.querySelectorAll('[data-theme-choice]');
    const saved = readSavedTheme();
    applyTheme(saved, false);

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const choice = btn.getAttribute('data-theme-choice');
            applyTheme(choice, true);
        });
    });

    if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onSystemChange = () => {
            if ((document.documentElement.dataset.theme || 'system') === 'system') {
                updateThemeButtons('system');
            }
        };
        if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
    }
}

function readSavedTheme() {
    try {
        const v = localStorage.getItem(THEME_STORAGE_KEY);
        if (v === 'light' || v === 'dark' || v === 'system') return v;
    } catch (_) { /* noop */ }
    return 'system';
}

function applyTheme(choice, persist) {
    const mode = (choice === 'light' || choice === 'dark' || choice === 'system') ? choice : 'system';
    document.documentElement.dataset.theme = mode;
    if (persist) {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, mode);
        } catch (_) { /* noop */ }
    }
    updateThemeButtons(mode);
}

function updateThemeButtons(mode) {
    document.querySelectorAll('[data-theme-choice]').forEach(btn => {
        const isCurrent = btn.getAttribute('data-theme-choice') === mode;
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        btn.classList.toggle('is-active', isCurrent);
    });
}

/* =========================================================================
   NAVEGACIÓN LATERAL POR SECCIONES / SIDEBAR NAVIGATION
   ========================================================================= */
function initNavigation() {
    const navLinks = document.querySelectorAll('.side-nav-link');
    const sections = document.querySelectorAll('.work-section');

    function activate(sectionId, updateHash) {
        const target = document.getElementById(sectionId);
        if (!target) return;

        sections.forEach(sec => sec.classList.toggle('is-active', sec.id === sectionId));
        navLinks.forEach(link => {
            const match = link.getAttribute('data-section') === sectionId;
            link.classList.toggle('is-active', match);
            if (match) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });

        if (updateHash && history.replaceState) {
            history.replaceState(null, '', `#${sectionId.replace(/^sec-/, '')}`);
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const id = link.getAttribute('data-section');
            activate(id, true);
        });
    });

    const hash = window.location.hash.replace(/^#/, '');
    if (hash && document.getElementById(`sec-${hash}`)) {
        activate(`sec-${hash}`, false);
    }
}

/* =========================================================================
   UTILIDAD DE BÚSQUEDA DE MAGNITUDES / QUANTITY HELPERS
   ========================================================================= */
function findQuantity(idOrSymbol) {
    return PHYSICAL_QUANTITIES.find(q =>
        q.id === idOrSymbol ||
        q.symbol === idOrSymbol ||
        (q.aliases && q.aliases.includes(idOrSymbol))
    );
}

function makeQuantityRecord(q) {
    return {
        id: q.id,
        name: q.name,
        nameEn: q.nameEn || q.name,
        symbol: q.symbol,
        html: q.html,
        latex: q.latex,
        unit: q.unit,
        dimension: new Dimension(q.dimension)
    };
}

function formatScaleNumber(val) {
    if (!Number.isFinite(val)) return '—';
    const abs = Math.abs(val);
    if (abs === 0) return '0';
    if (abs >= 1e-3 && abs < 1e4) {
        return Number(val.toPrecision(5)).toString();
    }
    return val.toExponential(4);
}

/* =========================================================================
   SECCIÓN 1: TEOREMA PI DE BUCKINGHAM / BUCKINGHAM PI THEOREM
   ========================================================================= */
let currentLabQuantities = [];
let activePresetId = '';

function populateLabSelects() {
    const presetSelect = document.getElementById('lab-preset-select');
    const quantitySelect = document.getElementById('lab-add-quantity-select');
    const lang = window.DIMENSIONAL_LANG;

    const prevPreset = presetSelect.value;
    const prevQty = quantitySelect.value;

    while (presetSelect.options.length > 1) presetSelect.remove(1);
    ENGINEERING_PRESETS.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = getLocalized(p, 'title', lang);
        presetSelect.appendChild(opt);
    });
    if (prevPreset) presetSelect.value = prevPreset;

    quantitySelect.innerHTML = '';
    PHYSICAL_QUANTITIES.forEach(q => {
        const opt = document.createElement('option');
        opt.value = q.id;
        opt.textContent = `${qName(q)} (${q.symbol}) — ${new Dimension(q.dimension).toString()}`;
        quantitySelect.appendChild(opt);
    });
    if (prevQty) quantitySelect.value = prevQty;
}

function renderPresetTheory() {
    const theoryBox = document.getElementById('lab-preset-theory');
    if (!theoryBox) return;
    if (!activePresetId) {
        theoryBox.innerHTML = '';
        return;
    }
    const preset = ENGINEERING_PRESETS.find(p => p.id === activePresetId);
    if (!preset) {
        theoryBox.innerHTML = '';
        return;
    }
    const lang = window.DIMENSIONAL_LANG;
    theoryBox.innerHTML = `
        <p class="preset-summary">
            <strong>${escapeHtml(getLocalized(preset, 'title', lang))}:</strong> ${escapeHtml(getLocalized(preset, 'description', lang))}
            <span class="preset-theory-detail">${escapeHtml(getLocalized(preset, 'theory', lang))}</span>
        </p>
    `;
}

function initLab() {
    const presetSelect = document.getElementById('lab-preset-select');
    const quantitySelect = document.getElementById('lab-add-quantity-select');
    const btnAddQuantity = document.getElementById('btn-lab-add-q');
    const btnReset = document.getElementById('btn-lab-reset');
    const feedback = document.getElementById('lab-feedback');

    populateLabSelects();

    presetSelect.addEventListener('change', () => {
        if (feedback) feedback.textContent = '';
        if (!presetSelect.value) {
            activePresetId = '';
            renderPresetTheory();
            return;
        }
        loadPreset(presetSelect.value);
    });

    btnAddQuantity.addEventListener('click', () => {
        const qId = quantitySelect.value;
        if (!qId) return;
        addQuantityToLab(qId);
    });

    btnReset.addEventListener('click', () => {
        currentLabQuantities = [];
        activePresetId = '';
        presetSelect.value = '';
        renderPresetTheory();
        if (feedback) feedback.textContent = uiText('Lista de variables vaciada.', 'Variable list cleared.');
        renderLabVariables();
        clearLabOutputs();
    });

    langRefreshCallbacks.push(() => {
        populateLabSelects();
        if (feedback) feedback.textContent = '';
        renderPresetTheory();
        renderLabVariables();
        recomputeLab();
    });

    presetSelect.value = 'drag_sphere';
    loadPreset('drag_sphere');
}

function loadPreset(presetId) {
    const preset = ENGINEERING_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    activePresetId = preset.id;
    currentLabQuantities = [];
    preset.quantities.forEach(qRef => {
        const found = findQuantity(qRef);
        if (found) currentLabQuantities.push(makeQuantityRecord(found));
    });

    renderPresetTheory();
    renderLabVariables();
    recomputeLab();
}

function addQuantityToLab(qId) {
    const feedback = document.getElementById('lab-feedback');
    const found = findQuantity(qId);
    if (!found) return;

    if (currentLabQuantities.some(q => q.id === found.id)) {
        if (feedback) {
            feedback.textContent = uiText(
                `La magnitud «${qName(found)}» ya figura en el sistema.`,
                `Quantity "${qName(found)}" is already in the system.`
            );
        }
        return;
    }

    currentLabQuantities.push(makeQuantityRecord(found));
    if (feedback) feedback.textContent = '';
    renderLabVariables();
    recomputeLab();
}

function removeQuantityFromLab(index) {
    const feedback = document.getElementById('lab-feedback');
    if (feedback) feedback.textContent = '';
    currentLabQuantities.splice(index, 1);
    renderLabVariables();
    recomputeLab();
}

function renderLabVariables() {
    const container = document.getElementById('lab-vars-container');
    if (!container) return;

    if (currentLabQuantities.length === 0) {
        container.innerHTML = `<p class="muted-note">${uiText(
            'Sin variables seleccionadas. Elegí un caso de referencia o añadí magnitudes del catálogo.',
            'No variables selected. Choose a reference case or add quantities from the catalog.'
        )}</p>`;
        return;
    }

    const removeLabel = uiText('Quitar', 'Remove');
    let html = '<ul class="var-list">';
    currentLabQuantities.forEach((q, idx) => {
        const name = qName(q);
        html += `
            <li class="var-item">
                <span class="var-sym">${q.html}</span>
                <span class="var-name">${escapeHtml(name)}</span>
                <span class="var-dim">${q.dimension.toHtml()}</span>
                <button type="button" class="btn-remove-var" data-remove-idx="${idx}" aria-label="${removeLabel} ${escapeHtml(name)}">${removeLabel}</button>
            </li>
        `;
    });
    html += '</ul>';
    container.innerHTML = html;

    container.querySelectorAll('.btn-remove-var').forEach(btn => {
        btn.addEventListener('click', () => {
            removeQuantityFromLab(Number(btn.getAttribute('data-remove-idx')));
        });
    });
}

function recomputeLab() {
    if (currentLabQuantities.length === 0) {
        clearLabOutputs();
        return;
    }

    const matrixObj = new DimensionalMatrix(currentLabQuantities);
    MatrixRenderer.renderPiGroups('lab-pi-results', matrixObj.analysis.groups);
    MatrixRenderer.renderMatrixTable('lab-matrix-display', matrixObj);
    MatrixRenderer.renderRrefTable('lab-rref-display', matrixObj.analysis, matrixObj.quantities);
}

function clearLabOutputs() {
    document.getElementById('lab-pi-results').innerHTML = `<p class="muted-note">${uiText(
        'Añadí al menos dos magnitudes dimensionales para calcular el espacio nulo.',
        'Add at least two dimensional quantities to compute the nullspace.'
    )}</p>`;
    const noData = uiText('Sin datos.', 'No data.');
    document.getElementById('lab-matrix-display').innerHTML = `<p class="muted-note">${noData}</p>`;
    document.getElementById('lab-rref-display').innerHTML = `<p class="muted-note">${noData}</p>`;
}

/* =========================================================================
   SECCIÓN 2: HOMOGENEIDAD Y EVALUACIÓN DE EXPRESIONES
   ========================================================================= */
function initChecker() {
    const inputEq = document.getElementById('checker-input-equation');
    const btnCheck = document.getElementById('btn-checker-run');
    const presetButtons = document.querySelectorAll('.checker-preset-btn');

    const run = () => {
        const text = inputEq.value.trim();
        if (!text) {
            document.getElementById('checker-result-box').innerHTML = `<p class="muted-note">${uiText(
                'Ingresá una ecuación (con «=») o una expresión algebraica para evaluar.',
                'Enter an equation (with "=") or an algebraic expression to evaluate.'
            )}</p>`;
            return;
        }
        runCheckerOrExpression(text);
    };

    btnCheck.addEventListener('click', run);
    inputEq.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            run();
        }
    });

    presetButtons.forEach(b => {
        b.addEventListener('click', () => {
            inputEq.value = b.getAttribute('data-eq');
            run();
        });
    });

    langRefreshCallbacks.push(run);
    run();
}

function formatCompatibleList(matches) {
    if (!matches || matches.length === 0) {
        return uiText('Sin coincidencia directa en el catálogo', 'No direct match in the catalog');
    }
    return matches.map(m => `${escapeHtml(qName(m))} (${m.html}, ${escapeHtml(m.unit)})`).join('; ');
}

function runCheckerOrExpression(rawInput) {
    const resultBox = document.getElementById('checker-result-box');
    const lang = window.DIMENSIONAL_LANG;

    try {
        if (rawInput.includes('=')) {
            const res = EquationParser.checkEquation(rawInput);
            const statusClass = res.isHomogeneous ? 'status-ok' : 'status-err';
            const statusText = res.isHomogeneous
                ? uiText('Dimensionalmente homogénea (consistente)', 'Dimensionally homogeneous (consistent)')
                : uiText('Dimensionalmente heterogénea (inconsistente)', 'Dimensionally heterogeneous (inconsistent)');

            let diffBlock = '';
            if (!res.isHomogeneous) {
                diffBlock = `
                    <dl class="diag-dl">
                        <dt>${uiText('Factor dimensional faltante ([LHS] / [RHS])', 'Missing dimensional factor ([LHS] / [RHS])')}</dt>
                        <dd><code>${res.diffDim.toHtml()}</code> — ${formatCompatibleList(res.diffMatches)}</dd>
                    </dl>
                `;
            }

            resultBox.innerHTML = `
                <p class="result-status ${statusClass}"><strong>${uiText('Estado:', 'Status:')}</strong> ${statusText}</p>
                <div class="table-scroll">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th scope="col">${uiText('Miembro', 'Side')}</th>
                                <th scope="col">${uiText('Expresión', 'Expression')}</th>
                                <th scope="col">${uiText('Dimensión SI', 'SI Dimension')}</th>
                                <th scope="col">${uiText('Magnitudes compatibles', 'Compatible quantities')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">${uiText('Izquierdo (LHS)', 'Left-hand side (LHS)')}</th>
                                <td><code>${escapeHtml(res.lhsStr)}</code></td>
                                <td class="mono-cell">${res.lhsDim.toHtml()}</td>
                                <td>${formatCompatibleList(res.lhsMatches)}</td>
                            </tr>
                            <tr>
                                <th scope="row">${uiText('Derecho (RHS)', 'Right-hand side (RHS)')}</th>
                                <td><code>${escapeHtml(res.rhsStr)}</code></td>
                                <td class="mono-cell">${res.rhsDim.toHtml()}</td>
                                <td>${formatCompatibleList(res.rhsMatches)}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                ${diffBlock}
            `;
        } else {
            const res = EquationParser.analyzeExpression(rawInput);
            const uniqueTerms = [];
            const seen = new Set();
            res.terms.forEach(t => {
                if (!seen.has(t.token)) {
                    seen.add(t.token);
                    uniqueTerms.push(t);
                }
            });

            let recHtml = '';
            if (res.isDimensionless) {
                if (res.dimensionlessMatch) {
                    const m = res.dimensionlessMatch;
                    const ratio = getLocalized(m.number, 'physicalRatio', lang);
                    const interp = getLocalized(m.number, 'interpretation', lang);
                    recHtml = `
                        <dt>${uiText('Reconocimiento algebraico', 'Algebraic recognition')}</dt>
                        <dd><strong>${escapeHtml(m.relationText)}</strong> — ${escapeHtml(ratio)}. ${escapeHtml(interp)}</dd>
                    `;
                } else {
                    recHtml = `
                        <dt>${uiText('Reconocimiento algebraico', 'Algebraic recognition')}</dt>
                        <dd>${uiText(
                            'Expresión adimensional [1] sin equivalencia registrada en el catálogo base.',
                            'Dimensionless expression [1] with no registered equivalent in the base catalog.'
                        )}</dd>
                    `;
                }
            }

            let termsTable = '';
            if (uniqueTerms.length > 0) {
                termsTable = `
                    <div class="table-scroll">
                        <table class="data-table">
                            <caption>${uiText('Variables identificadas en la expresión', 'Variables identified in the expression')}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">${uiText('Token', 'Token')}</th>
                                    <th scope="col">${uiText('Magnitud', 'Quantity')}</th>
                                    <th scope="col">${uiText('Dimensión', 'Dimension')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${uniqueTerms.map(t => `
                                    <tr>
                                        <td class="mono-cell"><code>${escapeHtml(t.token)}</code></td>
                                        <td>${t.name ? escapeHtml(qName(t)) : uiText('Definida en contexto', 'Defined in context')}</td>
                                        <td class="mono-cell">${t.dim.toHtml()}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            }

            resultBox.innerHTML = `
                <p class="result-status status-ok"><strong>${uiText('Evaluación dimensional de expresión', 'Dimensional expression evaluation')}</strong></p>
                <dl class="diag-dl">
                    <dt>${uiText('Expresión', 'Expression')}</dt>
                    <dd><code>${escapeHtml(res.expression)}</code></dd>
                    <dt>${uiText('Dimensión resultante', 'Resulting dimension')}</dt>
                    <dd class="mono-cell">${res.dim.toHtml()} ${res.isDimensionless ? uiText('(adimensional)', '(dimensionless)') : ''}</dd>
                    <dt>${uiText('Magnitudes compatibles', 'Compatible quantities')}</dt>
                    <dd>${res.isDimensionless ? uiText('Adimensional [1]', 'Dimensionless [1]') : formatCompatibleList(res.compatibleQuantities)}</dd>
                    ${recHtml}
                </dl>
                ${termsTable}
            `;
        }
    } catch (err) {
        resultBox.innerHTML = `
            <p class="result-status status-err"><strong>${uiText('Error dimensional o sintáctico:', 'Dimensional or syntax error:')}</strong> ${escapeHtml(err.message)}</p>
        `;
    }
}

/* =========================================================================
   SECCIÓN 3: SIMILITUD FÍSICA Y LEYES DE ESCALA
   ========================================================================= */
function initSimilarity() {
    const form = document.getElementById('sim-form');
    const selectCriterion = document.getElementById('sim-criterion');
    const inputLambdaL = document.getElementById('sim-lambda-L');
    const inputLambdaRho = document.getElementById('sim-lambda-rho');
    const inputLambdaG = document.getElementById('sim-lambda-g');
    const inputLambdaMu = document.getElementById('sim-lambda-mu');
    const resultsContainer = document.getElementById('sim-results-container');

    function solve() {
        try {
            const sim = SimilarityEngine.solveScaling({
                criterion: selectCriterion.value,
                lambda_L: inputLambdaL.value,
                lambda_rho: inputLambdaRho.value,
                lambda_g: inputLambdaG.value,
                lambda_mu: inputLambdaMu.value
            });
            renderSimilarityResults(sim);
        } catch (e) {
            resultsContainer.innerHTML = `<p class="result-status status-err"><strong>Error:</strong> ${escapeHtml(e.message)}</p>`;
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        solve();
    });

    selectCriterion.addEventListener('change', solve);
    langRefreshCallbacks.push(solve);
    solve();
}

function renderSimilarityResults(sim) {
    const container = document.getElementById('sim-results-container');

    let conflictHtml = '';
    if (sim.conflict) {
        conflictHtml = `
            <div class="conflict-note">
                <p class="result-status status-warn"><strong>${escapeHtml(sim.conflict.type)}</strong> (${escapeHtml(sim.conflict.ratioLabel)} = ${formatScaleNumber(sim.conflict.ratio)})</p>
                <p>${escapeHtml(sim.conflict.explanation)}</p>
            </div>
        `;
    }

    const rowsHtml = sim.rows.map(r => `
        <tr>
            <th scope="row">${escapeHtml(r.magnitude)}</th>
            <td class="mono-cell">${r.symbolHtml}</td>
            <td class="mono-cell">${r.formulaHtml}</td>
            <td class="num-cell">${formatScaleNumber(r.value)}</td>
        </tr>
    `).join('');

    container.innerHTML = `
        ${conflictHtml}
        <div class="table-scroll">
            <table class="data-table">
                <caption>${escapeHtml(sim.criterionLabel)} — ${uiText('Razones modelo / prototipo', 'Model / prototype ratios')} (λ<sub>X</sub> = X<sub>m</sub> / X<sub>p</sub>)</caption>
                <thead>
                    <tr>
                        <th scope="col">${uiText('Magnitud física', 'Physical quantity')}</th>
                        <th scope="col">${uiText('Factor', 'Factor')}</th>
                        <th scope="col">${uiText('Ley de escala', 'Scaling law')}</th>
                        <th scope="col" class="num-col">${uiText('Valor numérico', 'Numeric value')}</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        </div>
    `;
}

/* =========================================================================
   SECCIÓN 4: SÍNTESIS DE LEYES DE POTENCIA
   ========================================================================= */
function initSynthesizer() {
    const selectTarget = document.getElementById('synth-target-select');
    const selectBasis = document.getElementById('synth-basis-select');
    const btnAddBasis = document.getElementById('btn-synth-add-basis');
    const btnSolve = document.getElementById('btn-synth-solve');
    const basisList = document.getElementById('synth-basis-list');
    const resultBox = document.getElementById('synth-result-box');
    const presetContainer = document.getElementById('synth-presets');

    let selectedBasis = ['length', 'gravity'];

    function populateSelects() {
        const prevTarget = selectTarget.value || 'time';
        const prevBasis = selectBasis.value;

        selectTarget.innerHTML = '';
        selectBasis.innerHTML = '';
        PHYSICAL_QUANTITIES.forEach(q => {
            const label = `${qName(q)} (${q.symbol}) — ${new Dimension(q.dimension).toString()}`;
            const opt1 = document.createElement('option');
            opt1.value = q.id;
            opt1.textContent = label;
            selectTarget.appendChild(opt1);

            const opt2 = document.createElement('option');
            opt2.value = q.id;
            opt2.textContent = label;
            selectBasis.appendChild(opt2);
        });
        selectTarget.value = prevTarget;
        if (prevBasis) selectBasis.value = prevBasis;
    }

    function renderPresets() {
        if (!presetContainer || typeof POWER_LAW_PRESETS === 'undefined') return;
        const lang = window.DIMENSIONAL_LANG;
        presetContainer.innerHTML = POWER_LAW_PRESETS.map(p =>
            `<button type="button" class="btn-inline synth-preset-btn" data-preset="${escapeHtml(p.id)}">${escapeHtml(getLocalized(p, 'label', lang))}</button>`
        ).join('');
        presetContainer.querySelectorAll('.synth-preset-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const p = POWER_LAW_PRESETS.find(item => item.id === btn.getAttribute('data-preset'));
                if (!p) return;
                selectTarget.value = p.target;
                selectedBasis = [...p.basis];
                renderBasis();
                solve();
            });
        });
    }

    function renderBasis() {
        if (selectedBasis.length === 0) {
            basisList.innerHTML = `<p class="muted-note">${uiText('Ninguna variable base seleccionada.', 'No basis variables selected.')}</p>`;
            return;
        }
        const removeLabel = uiText('Quitar', 'Remove');
        basisList.innerHTML = '<ul class="var-list">' + selectedBasis.map((bId, idx) => {
            const f = findQuantity(bId);
            const dim = new Dimension(f.dimension);
            const name = qName(f);
            return `
                <li class="var-item">
                    <span class="var-sym">${f.html}</span>
                    <span class="var-name">${escapeHtml(name)}</span>
                    <span class="var-dim">${dim.toHtml()}</span>
                    <button type="button" class="btn-remove-var" data-synth-remove="${idx}" aria-label="${removeLabel} ${escapeHtml(name)}">${removeLabel}</button>
                </li>
            `;
        }).join('') + '</ul>';

        basisList.querySelectorAll('[data-synth-remove]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedBasis.splice(Number(btn.getAttribute('data-synth-remove')), 1);
                renderBasis();
                solve();
            });
        });
    }

    function solve() {
        const targetQ = findQuantity(selectTarget.value);
        if (!targetQ) return;
        const targetRec = makeQuantityRecord(targetQ);
        const basisRecs = selectedBasis.map(id => makeQuantityRecord(findQuantity(id)));

        const res = PowerLawSolver.solve(targetRec, basisRecs);
        if (!res.possible) {
            resultBox.innerHTML = `
                <p class="result-status status-err"><strong>${uiText('Síntesis imposible:', 'Synthesis impossible:')}</strong> ${escapeHtml(res.message)}</p>
            `;
            return;
        }

        let indeterminacyHtml = '';
        if (!res.unique) {
            const freeNames = res.freeVars.map(v => `${qName(v)} (${v.html})`).join(', ');
            indeterminacyHtml = `
                <p class="result-status status-warn">
                    <strong>${uiText(
                        `Sistema subdeterminado (${res.freeCount} grado${res.freeCount > 1 ? 's' : ''} de libertad):`,
                        `Underdetermined system (${res.freeCount} degree${res.freeCount > 1 ? 's' : ''} of freedom):`
                    )}</strong>
                    ${uiText(
                        `Las variables ${freeNames} permiten formar grupos adimensionales internos; la tabla muestra una solución particular fijando exponente libre igual a 0.`,
                        `Variables ${freeNames} allow forming internal dimensionless groups; the table shows a particular solution with free exponents set to 0.`
                    )}
                </p>
            `;
        }

        const freeTag = uiText(' (libre)', ' (free)');
        const rowsHtml = res.entries.map(item => `
            <tr>
                <th scope="row">${item.html} — ${escapeHtml(qName(item))}</th>
                <td class="mono-cell">${item.dimension.toHtml()}</td>
                <td class="num-cell">${item.exponent.toDisplay()}${item.isFree ? freeTag : ''}</td>
            </tr>
        `).join('');

        resultBox.innerHTML = `
            <p class="result-status status-ok"><strong>${uiText('Ley de potencia dimensionalmente compatible', 'Dimensionally consistent power law')}</strong></p>
            ${indeterminacyHtml}
            <div class="pi-formula-block">
                <div class="math-display">${res.formulaHtml}</div>
                <div class="pi-plain-mono"><code>LaTeX: ${escapeHtml(res.formulaLatex)}</code></div>
            </div>
            <p class="functional-note">
                ${uiText(
                    '<strong>Alcance:</strong> El coeficiente adimensional <var>C</var> queda indeterminado por el análisis dimensional (por ejemplo, <var>C</var> = 2π en el período del péndulo simple).',
                    '<strong>Scope:</strong> The dimensionless prefactor <var>C</var> remains undetermined by dimensional analysis (for example, <var>C</var> = 2π for the simple pendulum period).'
                )}
            </p>
            <div class="table-scroll">
                <table class="data-table">
                    <caption>${uiText('Exponentes racionales exactos', 'Exact rational exponents')}</caption>
                    <thead>
                        <tr>
                            <th scope="col">${uiText('Variable base', 'Basis variable')}</th>
                            <th scope="col">${uiText('Dimensión', 'Dimension')}</th>
                            <th scope="col" class="num-col">${uiText('Exponente', 'Exponent')}</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
        `;
    }

    btnAddBasis.addEventListener('click', () => {
        const bId = selectBasis.value;
        if (bId && !selectedBasis.includes(bId)) {
            selectedBasis.push(bId);
            renderBasis();
            solve();
        }
    });

    selectTarget.addEventListener('change', solve);
    btnSolve.addEventListener('click', solve);

    langRefreshCallbacks.push(() => {
        populateSelects();
        renderPresets();
        renderBasis();
        solve();
    });

    populateSelects();
    renderPresets();
    renderBasis();
    solve();
}

/* =========================================================================
   SECCIÓN 5: CATÁLOGO DE NÚMEROS ADIMENSIONALES
   ========================================================================= */
function initCatalog() {
    const searchInput = document.getElementById('catalog-search-input');
    const domainFilter = document.getElementById('catalog-domain-filter');
    const countEl = document.getElementById('catalog-count');
    const container = document.getElementById('catalog-entries-container');

    const domainPairs = [];
    const seenDomains = new Set();
    DIMENSIONLESS_NUMBERS.forEach(n => {
        if (!seenDomains.has(n.domain)) {
            seenDomains.add(n.domain);
            domainPairs.push({ es: n.domain, en: n.domainEn || n.domain });
        }
    });

    function populateDomainFilter() {
        const prev = domainFilter.value || 'ALL';
        const isEn = window.DIMENSIONAL_LANG === 'en';
        while (domainFilter.options.length > 1) domainFilter.remove(1);
        const sorted = [...domainPairs].sort((a, b) =>
            (isEn ? a.en : a.es).localeCompare(isEn ? b.en : b.es)
        );
        sorted.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.es;
            opt.textContent = isEn ? d.en : d.es;
            domainFilter.appendChild(opt);
        });
        domainFilter.value = prev;
    }

    function renderCatalog() {
        const lang = window.DIMENSIONAL_LANG;
        const query = searchInput.value.toLowerCase().trim();
        const selectedDomain = domainFilter.value;

        const filtered = DIMENSIONLESS_NUMBERS.filter(item => {
            const haystack = [
                item.name, item.nameEn || '',
                item.symbol,
                item.physicalRatio, item.physicalRatioEn || '',
                item.interpretation, item.interpretationEn || '',
                item.domain, item.domainEn || ''
            ].join(' ').toLowerCase();
            const matchQuery = !query || haystack.includes(query);
            const matchDomain = selectedDomain === 'ALL' || item.domain === selectedDomain;
            return matchQuery && matchDomain;
        });

        if (countEl) {
            countEl.textContent = uiText(
                `Mostrando ${filtered.length} de ${DIMENSIONLESS_NUMBERS.length} grupos adimensionales.`,
                `Showing ${filtered.length} of ${DIMENSIONLESS_NUMBERS.length} dimensionless groups.`
            );
        }

        if (filtered.length === 0) {
            container.innerHTML = `<p class="muted-note">${uiText(
                'Ningún número adimensional coincide con el criterio de búsqueda.',
                'No dimensionless number matches the search criteria.'
            )}</p>`;
            return;
        }

        const lblRatio = uiText('Balance físico', 'Physical ratio');
        const lblInterp = uiText('Interpretación', 'Interpretation');
        const lblAsym = uiText('Límites asintóticos', 'Asymptotic limits');
        const lblRef = uiText('Referencia', 'Reference');

        container.innerHTML = filtered.map(item => {
            const name = getLocalized(item, 'name', lang);
            const domain = getLocalized(item, 'domain', lang);
            const ratio = getLocalized(item, 'physicalRatio', lang);
            const interp = getLocalized(item, 'interpretation', lang);
            const asym = getLocalized(item, 'asymptotics', lang);
            return `
            <article class="catalog-entry">
                <header class="catalog-entry-head">
                    <span class="catalog-sym">${escapeHtml(item.symbol)}</span>
                    <h3>${escapeHtml(name)}</h3>
                    <span class="catalog-domain">${escapeHtml(domain)}</span>
                </header>
                <div class="catalog-body">
                    <div class="catalog-formula">
                        <span class="math-inline">${escapeHtml(item.symbol)} = ${item.formulaHtml}</span>
                        <code class="catalog-def">${escapeHtml(item.definition)}</code>
                    </div>
                    <dl class="catalog-dl">
                        <dt>${lblRatio}</dt>
                        <dd>${escapeHtml(ratio)}</dd>
                        <dt>${lblInterp}</dt>
                        <dd>${escapeHtml(interp)}</dd>
                        ${asym ? `<dt>${lblAsym}</dt><dd>${escapeHtml(asym)}</dd>` : ''}
                        <dt>${lblRef}</dt>
                        <dd><em>${escapeHtml(item.references)}</em></dd>
                    </dl>
                </div>
            </article>
            `;
        }).join('');
    }

    searchInput.addEventListener('input', renderCatalog);
    domainFilter.addEventListener('change', renderCatalog);

    langRefreshCallbacks.push(() => {
        populateDomainFilter();
        renderCatalog();
    });

    populateDomainFilter();
    renderCatalog();
}
