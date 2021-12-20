/**
 * dimensional — Controlador principal de la interfaz web.
 * Dominio público — CC0 1.0 Universal.
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initLab();
    initChecker();
    initSimilarity();
    initSynthesizer();
    initCatalog();
});

/* =========================================================================
   TEMA: SISTEMA (DEFAULT) / CLARO / OSCURO
   ========================================================================= */
const THEME_STORAGE_KEY = 'dimensional-theme';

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

    // Escuchar cambios del sistema cuando el modo activo es 'system'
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
    } catch (_) { /* modo privado / sin storage */ }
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
   NAVEGACIÓN LATERAL POR SECCIONES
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

    // Soportar ancla inicial en la URL (ej. #checker)
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && document.getElementById(`sec-${hash}`)) {
        activate(`sec-${hash}`, false);
    }
}

/* =========================================================================
   UTILIDAD DE BÚSQUEDA DE MAGNITUDES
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
   SECCIÓN 1: TEOREMA PI DE BUCKINGHAM
   ========================================================================= */
let currentLabQuantities = [];

function initLab() {
    const presetSelect = document.getElementById('lab-preset-select');
    const quantitySelect = document.getElementById('lab-add-quantity-select');
    const btnAddQuantity = document.getElementById('btn-lab-add-q');
    const btnReset = document.getElementById('btn-lab-reset');
    const feedback = document.getElementById('lab-feedback');

    ENGINEERING_PRESETS.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.title;
        presetSelect.appendChild(opt);
    });

    PHYSICAL_QUANTITIES.forEach(q => {
        const opt = document.createElement('option');
        opt.value = q.id;
        opt.textContent = `${q.name} (${q.symbol}) — ${new Dimension(q.dimension).toString()}`;
        quantitySelect.appendChild(opt);
    });

    presetSelect.addEventListener('change', () => {
        if (feedback) feedback.textContent = '';
        if (!presetSelect.value) return;
        loadPreset(presetSelect.value);
    });

    btnAddQuantity.addEventListener('click', () => {
        const qId = quantitySelect.value;
        if (!qId) return;
        addQuantityToLab(qId);
    });

    btnReset.addEventListener('click', () => {
        currentLabQuantities = [];
        presetSelect.value = '';
        const theoryBox = document.getElementById('lab-preset-theory');
        if (theoryBox) theoryBox.innerHTML = '';
        if (feedback) feedback.textContent = 'Lista de variables vaciada.';
        renderLabVariables();
        clearLabOutputs();
    });

    // Caso inicial: arrastre en esfera
    presetSelect.value = 'drag_sphere';
    loadPreset('drag_sphere');
}

function loadPreset(presetId) {
    const preset = ENGINEERING_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    currentLabQuantities = [];
    preset.quantities.forEach(qRef => {
        const found = findQuantity(qRef);
        if (found) currentLabQuantities.push(makeQuantityRecord(found));
    });

    const theoryBox = document.getElementById('lab-preset-theory');
    if (theoryBox) {
        theoryBox.innerHTML = `
            <p class="preset-summary">
                <strong>${escapeHtml(preset.title)}:</strong> ${escapeHtml(preset.description)}
                <span class="preset-theory-detail">${escapeHtml(preset.theory)}</span>
            </p>
        `;
    }

    renderLabVariables();
    recomputeLab();
}

function addQuantityToLab(qId) {
    const feedback = document.getElementById('lab-feedback');
    const found = findQuantity(qId);
    if (!found) return;

    if (currentLabQuantities.some(q => q.id === found.id)) {
        if (feedback) feedback.textContent = `La magnitud «${found.name}» ya figura en el sistema.`;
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
        container.innerHTML = '<p class="muted-note">Sin variables seleccionadas. Elegí un caso de referencia o añadí magnitudes del catálogo.</p>';
        return;
    }

    let html = '<ul class="var-list">';
    currentLabQuantities.forEach((q, idx) => {
        html += `
            <li class="var-item">
                <span class="var-sym">${q.html}</span>
                <span class="var-name">${escapeHtml(q.name)}</span>
                <span class="var-dim">${q.dimension.toHtml()}</span>
                <button type="button" class="btn-remove-var" data-remove-idx="${idx}" aria-label="Quitar ${escapeHtml(q.name)}">Quitar</button>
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
    document.getElementById('lab-pi-results').innerHTML = '<p class="muted-note">Añadí al menos dos magnitudes dimensionales para calcular el espacio nulo.</p>';
    document.getElementById('lab-matrix-display').innerHTML = '<p class="muted-note">Sin datos.</p>';
    document.getElementById('lab-rref-display').innerHTML = '<p class="muted-note">Sin datos.</p>';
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
            document.getElementById('checker-result-box').innerHTML = '<p class="muted-note">Ingresá una ecuación (con «=») o una expresión algebraica para evaluar.</p>';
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

    run();
}

function formatCompatibleList(matches) {
    if (!matches || matches.length === 0) return 'Sin coincidencia directa en el catálogo';
    return matches.map(m => `${escapeHtml(m.name)} (${m.html}, ${escapeHtml(m.unit)})`).join('; ');
}

function runCheckerOrExpression(rawInput) {
    const resultBox = document.getElementById('checker-result-box');

    try {
        if (rawInput.includes('=')) {
            const res = EquationParser.checkEquation(rawInput);
            const statusClass = res.isHomogeneous ? 'status-ok' : 'status-err';
            const statusText = res.isHomogeneous
                ? 'Dimensionalmente homogénea (consistente)'
                : 'Dimensionalmente heterogénea (inconsistente)';

            let diffBlock = '';
            if (!res.isHomogeneous) {
                diffBlock = `
                    <dl class="diag-dl">
                        <dt>Factor dimensional faltante ([LHS] / [RHS])</dt>
                        <dd><code>${res.diffDim.toHtml()}</code> — ${formatCompatibleList(res.diffMatches)}</dd>
                    </dl>
                `;
            }

            resultBox.innerHTML = `
                <p class="result-status ${statusClass}"><strong>Estado:</strong> ${statusText}</p>
                <div class="table-scroll">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th scope="col">Miembro</th>
                                <th scope="col">Expresión</th>
                                <th scope="col">Dimensión SI</th>
                                <th scope="col">Magnitudes compatibles</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">Izquierdo (LHS)</th>
                                <td><code>${escapeHtml(res.lhsStr)}</code></td>
                                <td class="mono-cell">${res.lhsDim.toHtml()}</td>
                                <td>${formatCompatibleList(res.lhsMatches)}</td>
                            </tr>
                            <tr>
                                <th scope="row">Derecho (RHS)</th>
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
                    recHtml = `
                        <dt>Reconocimiento algebraico</dt>
                        <dd><strong>${escapeHtml(m.relationText)}</strong> — ${escapeHtml(m.number.physicalRatio)}. ${escapeHtml(m.number.interpretation)}</dd>
                    `;
                } else {
                    recHtml = `
                        <dt>Reconocimiento algebraico</dt>
                        <dd>Expresión adimensional [1] sin equivalencia registrada en el catálogo base.</dd>
                    `;
                }
            }

            let termsTable = '';
            if (uniqueTerms.length > 0) {
                termsTable = `
                    <div class="table-scroll">
                        <table class="data-table">
                            <caption>Variables identificadas en la expresión</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Token</th>
                                    <th scope="col">Magnitud</th>
                                    <th scope="col">Dimensión</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${uniqueTerms.map(t => `
                                    <tr>
                                        <td class="mono-cell"><code>${escapeHtml(t.token)}</code></td>
                                        <td>${t.name ? escapeHtml(t.name) : 'Definida en contexto'}</td>
                                        <td class="mono-cell">${t.dim.toHtml()}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            }

            resultBox.innerHTML = `
                <p class="result-status status-ok"><strong>Evaluación dimensional de expresión</strong></p>
                <dl class="diag-dl">
                    <dt>Expresión</dt>
                    <dd><code>${escapeHtml(res.expression)}</code></dd>
                    <dt>Dimensión resultante</dt>
                    <dd class="mono-cell">${res.dim.toHtml()} ${res.isDimensionless ? '(adimensional)' : ''}</dd>
                    <dt>Magnitudes compatibles</dt>
                    <dd>${res.isDimensionless ? 'Adimensional [1]' : formatCompatibleList(res.compatibleQuantities)}</dd>
                    ${recHtml}
                </dl>
                ${termsTable}
            `;
        }
    } catch (err) {
        resultBox.innerHTML = `
            <p class="result-status status-err"><strong>Error dimensional o sintáctico:</strong> ${escapeHtml(err.message)}</p>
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
                <caption>${escapeHtml(sim.criterionLabel)} — Razones modelo / prototipo (λ<sub>X</sub> = X<sub>m</sub> / X<sub>p</sub>)</caption>
                <thead>
                    <tr>
                        <th scope="col">Magnitud física</th>
                        <th scope="col">Factor</th>
                        <th scope="col">Ley de escala</th>
                        <th scope="col" class="num-col">Valor numérico</th>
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

    PHYSICAL_QUANTITIES.forEach(q => {
        const label = `${q.name} (${q.symbol}) — ${new Dimension(q.dimension).toString()}`;
        const opt1 = document.createElement('option');
        opt1.value = q.id;
        opt1.textContent = label;
        selectTarget.appendChild(opt1);

        const opt2 = document.createElement('option');
        opt2.value = q.id;
        opt2.textContent = label;
        selectBasis.appendChild(opt2);
    });

    selectTarget.value = 'time';

    if (presetContainer && typeof POWER_LAW_PRESETS !== 'undefined') {
        presetContainer.innerHTML = POWER_LAW_PRESETS.map(p =>
            `<button type="button" class="btn-inline synth-preset-btn" data-preset="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>`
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
            basisList.innerHTML = '<p class="muted-note">Ninguna variable base seleccionada.</p>';
            return;
        }
        basisList.innerHTML = '<ul class="var-list">' + selectedBasis.map((bId, idx) => {
            const f = findQuantity(bId);
            const dim = new Dimension(f.dimension);
            return `
                <li class="var-item">
                    <span class="var-sym">${f.html}</span>
                    <span class="var-name">${escapeHtml(f.name)}</span>
                    <span class="var-dim">${dim.toHtml()}</span>
                    <button type="button" class="btn-remove-var" data-synth-remove="${idx}" aria-label="Quitar ${escapeHtml(f.name)}">Quitar</button>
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
                <p class="result-status status-err"><strong>Síntesis imposible:</strong> ${escapeHtml(res.message)}</p>
            `;
            return;
        }

        let indeterminacyHtml = '';
        if (!res.unique) {
            const freeNames = res.freeVars.map(v => `${v.name} (${v.html})`).join(', ');
            indeterminacyHtml = `
                <p class="result-status status-warn">
                    <strong>Sistema subdeterminado (${res.freeCount} grado${res.freeCount > 1 ? 's' : ''} de libertad):</strong>
                    Las variables ${freeNames} permiten formar grupos adimensionales internos; la tabla muestra una solución particular fijando exponente libre igual a 0.
                </p>
            `;
        }

        const rowsHtml = res.entries.map(item => `
            <tr>
                <th scope="row">${item.html} — ${escapeHtml(item.name)}</th>
                <td class="mono-cell">${item.dimension.toHtml()}</td>
                <td class="num-cell">${item.exponent.toDisplay()}${item.isFree ? ' (libre)' : ''}</td>
            </tr>
        `).join('');

        resultBox.innerHTML = `
            <p class="result-status status-ok"><strong>Ley de potencia dimensionalmente compatible</strong></p>
            ${indeterminacyHtml}
            <div class="pi-formula-block">
                <div class="math-display">${res.formulaHtml}</div>
                <div class="pi-plain-mono"><code>LaTeX: ${escapeHtml(res.formulaLatex)}</code></div>
            </div>
            <p class="functional-note">
                <strong>Alcance:</strong> El coeficiente adimensional <var>C</var> queda indeterminado por el análisis dimensional (por ejemplo, <var>C</var> = 2π en el período del péndulo simple).
            </p>
            <div class="table-scroll">
                <table class="data-table">
                    <caption>Exponentes racionales exactos</caption>
                    <thead>
                        <tr>
                            <th scope="col">Variable base</th>
                            <th scope="col">Dimensión</th>
                            <th scope="col" class="num-col">Exponente</th>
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

    const domains = Array.from(new Set(DIMENSIONLESS_NUMBERS.map(n => n.domain))).sort();
    domains.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d;
        opt.textContent = d;
        domainFilter.appendChild(opt);
    });

    function renderCatalog() {
        const query = searchInput.value.toLowerCase().trim();
        const selectedDomain = domainFilter.value;

        const filtered = DIMENSIONLESS_NUMBERS.filter(item => {
            const matchQuery = !query ||
                item.name.toLowerCase().includes(query) ||
                item.symbol.toLowerCase().includes(query) ||
                item.physicalRatio.toLowerCase().includes(query) ||
                item.interpretation.toLowerCase().includes(query) ||
                item.domain.toLowerCase().includes(query);
            const matchDomain = selectedDomain === 'ALL' || item.domain === selectedDomain;
            return matchQuery && matchDomain;
        });

        if (countEl) {
            countEl.textContent = `Mostrando ${filtered.length} de ${DIMENSIONLESS_NUMBERS.length} grupos adimensionales.`;
        }

        if (filtered.length === 0) {
            container.innerHTML = '<p class="muted-note">Ningún número adimensional coincide con el criterio de búsqueda.</p>';
            return;
        }

        container.innerHTML = filtered.map(item => `
            <article class="catalog-entry">
                <header class="catalog-entry-head">
                    <span class="catalog-sym">${escapeHtml(item.symbol)}</span>
                    <h3>${escapeHtml(item.name)}</h3>
                    <span class="catalog-domain">${escapeHtml(item.domain)}</span>
                </header>
                <div class="catalog-body">
                    <div class="catalog-formula">
                        <span class="math-inline">${escapeHtml(item.symbol)} = ${item.formulaHtml}</span>
                        <code class="catalog-def">${escapeHtml(item.definition)}</code>
                    </div>
                    <dl class="catalog-dl">
                        <dt>Balance físico</dt>
                        <dd>${escapeHtml(item.physicalRatio)}</dd>
                        <dt>Interpretación</dt>
                        <dd>${escapeHtml(item.interpretation)}</dd>
                        ${item.asymptotics ? `<dt>Límites asintóticos</dt><dd>${escapeHtml(item.asymptotics)}</dd>` : ''}
                        <dt>Referencia</dt>
                        <dd><em>${escapeHtml(item.references)}</em></dd>
                    </dl>
                </div>
            </article>
        `).join('');
    }

    searchInput.addEventListener('input', renderCatalog);
    domainFilter.addEventListener('change', renderCatalog);
    renderCatalog();
}
