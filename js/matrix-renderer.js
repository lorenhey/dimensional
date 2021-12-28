/**
 * dimensional — Renderizado HTML semántico de matrices dimensionales,
 * reducción Gauss-Jordan (RREF) y grupos adimensionales Pi (ES / EN).
 * Semantic HTML rendering of dimensional matrices, Gauss-Jordan RREF,
 * and dimensionless Pi groups (ES / EN).
 * Dominio público / Public domain — CC0 1.0 Universal.
 */

class MatrixRenderer {
    static renderMatrixTable(containerId, matrixObj) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const lang = (typeof getActiveLang === 'function') ? getActiveLang() : 'es';
        const isEn = lang === 'en';
        const t = (es, en) => (isEn ? en : es);

        const { rawMatrix, activeDimensions, quantities, analysis } = matrixObj;
        const { pivotCols = [], freeCols = [] } = analysis || {};

        if (activeDimensions.length === 0 || quantities.length === 0) {
            container.innerHTML = `<p class="muted-note">${t(
                'Todas las variables seleccionadas son adimensionales o no hay variables en el sistema.',
                'All selected variables are dimensionless or no variables are in the system.'
            )}</p>`;
            return;
        }

        let html = `
            <div class="table-scroll">
                <table class="data-table matrix-table">
                    <caption>${t(
                        `Matriz dimensional D ∈ ℚ<sup>${matrixObj.m}×${matrixObj.n}</sup> — filas: dimensiones fundamentales SI; columnas: variables del sistema`,
                        `Dimensional matrix D ∈ ℚ<sup>${matrixObj.m}×${matrixObj.n}</sup> — rows: SI base dimensions; columns: system variables`
                    )}</caption>
                    <thead>
                        <tr>
                            <th scope="col" class="matrix-corner">${t('Dimensión \\ Variable', 'Dimension \\ Variable')}</th>
        `;

        quantities.forEach((q, colIdx) => {
            const isPivot = pivotCols.includes(colIdx);
            const isFree = freeCols.includes(colIdx);
            const roleLabel = isPivot ? t('Pivote', 'Pivot') : (isFree ? t('Libre', 'Free') : '');
            const roleClass = isPivot ? 'col-pivot' : (isFree ? 'col-free' : '');
            const qName = (isEn && q.nameEn) ? q.nameEn : q.name;
            html += `
                <th scope="col" class="matrix-col ${roleClass}">
                    <div class="col-sym">${q.html || escapeHtml(q.symbol)}</div>
                    <div class="col-sub">${escapeHtml(qName)}</div>
                    <div class="col-role">${roleLabel}</div>
                </th>
            `;
        });

        html += '</tr></thead><tbody>';

        activeDimensions.forEach((dimName, rowIdx) => {
            const dimInfo = BASE_DIMENSIONS.find(d => d.id === dimName) || { symbol: dimName, name: dimName, nameEn: dimName, unit: '' };
            const dName = (isEn && dimInfo.nameEn) ? dimInfo.nameEn : dimInfo.name;
            html += `
                <tr>
                    <th scope="row" class="matrix-row-head">
                        <span class="mono-sym">[${dimInfo.symbol}]</span>
                        <span class="row-dim-name">${escapeHtml(dName)} (${escapeHtml(dimInfo.unit)})</span>
                    </th>
            `;

            quantities.forEach((_, colIdx) => {
                const cellVal = rawMatrix[rowIdx][colIdx];
                const isZero = cellVal.isZero();
                html += `<td class="num-cell ${isZero ? 'cell-zero' : 'cell-nonzero'}">${cellVal.toDisplay()}</td>`;
            });

            html += '</tr>';
        });

        html += `
                    </tbody>
                </table>
            </div>
            <p class="matrix-summary">
                <strong>${t('Variables (n):', 'Variables (n):')}</strong> ${matrixObj.n} ·
                <strong>${t('Dimensiones activas (m):', 'Active dimensions (m):')}</strong> ${matrixObj.m} ·
                <strong>${t('Rango algebraico (r):', 'Algebraic rank (r):')}</strong> ${analysis.rank} ·
                <strong>${t('Grupos Π independientes (k = n − r):', 'Independent Π groups (k = n − r):')}</strong> ${analysis.numGroups}
            </p>
        `;

        container.innerHTML = html;
    }

    static renderRrefTable(containerId, analysis, quantities) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const lang = (typeof getActiveLang === 'function') ? getActiveLang() : 'es';
        const isEn = lang === 'en';
        const t = (es, en) => (isEn ? en : es);
        const rowPrefix = isEn ? 'R' : 'F';

        const { rref, pivotCols, freeCols, steps } = analysis;
        if (!rref || rref.length === 0) {
            container.innerHTML = `<p class="muted-note">${t('Sin filas activas para reducir.', 'No active rows to reduce.')}</p>`;
            return;
        }

        let html = `
            <div class="table-scroll">
                <table class="data-table matrix-table">
                    <caption>${t(
                        'Forma escalonada reducida por filas (RREF) en aritmética racional exacta',
                        'Reduced row echelon form (RREF) in exact rational arithmetic'
                    )}</caption>
                    <thead>
                        <tr>
                            <th scope="col" class="matrix-corner">${t('Fila', 'Row')}</th>
        `;

        quantities.forEach((q, colIdx) => {
            const isPivot = pivotCols.includes(colIdx);
            const isFree = freeCols.includes(colIdx);
            const roleClass = isPivot ? 'col-pivot' : (isFree ? 'col-free' : '');
            html += `
                <th scope="col" class="matrix-col ${roleClass}">
                    <div class="col-sym">${q.html || escapeHtml(q.symbol)}</div>
                    <div class="col-role">${isPivot ? t('Pivote', 'Pivot') : t('Libre', 'Free')}</div>
                </th>
            `;
        });

        html += '</tr></thead><tbody>';

        rref.forEach((row, rIdx) => {
            html += `<tr><th scope="row" class="matrix-row-head">${rowPrefix}<sub>${rIdx + 1}</sub></th>`;
            row.forEach((cell, cIdx) => {
                const isPivot = pivotCols.includes(cIdx) && rIdx === pivotCols.indexOf(cIdx);
                const isZero = cell.isZero();
                const cls = isPivot ? 'cell-pivot' : (isZero ? 'cell-zero' : 'cell-nonzero');
                html += `<td class="num-cell ${cls}">${cell.toDisplay()}</td>`;
            });
            html += '</tr>';
        });

        html += '</tbody></table></div>';

        if (steps && steps.length > 1) {
            const opsCount = steps.length - 1;
            html += `
                <details class="steps-details">
                    <summary>${t(
                        `Ver derivación paso a paso de Gauss-Jordan (${opsCount} operaciones elementales)`,
                        `Show step-by-step Gauss-Jordan derivation (${opsCount} elementary operations)`
                    )}</summary>
                    <ol class="steps-list">
            `;
            steps.forEach((step, idx) => {
                const stepDesc = idx === 0
                    ? t('Estado inicial', 'Initial state')
                    : escapeHtml((isEn && step.descEn) ? step.descEn : step.desc);
                html += `<li><div class="step-desc">${stepDesc}</div>`;
                html += '<div class="table-scroll"><table class="data-table step-table"><tbody>';
                step.matrix.forEach((mRow, rIdx) => {
                    html += `<tr><th scope="row">${rowPrefix}<sub>${rIdx + 1}</sub></th>`;
                    mRow.forEach(cell => {
                        html += `<td class="num-cell ${cell.isZero() ? 'cell-zero' : 'cell-nonzero'}">${cell.toDisplay()}</td>`;
                    });
                    html += '</tr>';
                });
                html += '</tbody></table></div></li>';
            });
            html += '</ol></details>';
        }

        container.innerHTML = html;
    }

    static renderPiGroups(containerId, groups) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const lang = (typeof getActiveLang === 'function') ? getActiveLang() : 'es';
        const isEn = lang === 'en';
        const t = (es, en) => (isEn ? en : es);

        if (!groups || groups.length === 0) {
            container.innerHTML = `
                <p class="muted-note">
                    ${t(
                        'No existen grupos adimensionales independientes (n − r = 0). Las variables seleccionadas son dimensionalmente independientes entre sí o insuficientes para formar combinaciones adimensionales.',
                        'No independent dimensionless groups exist (n − r = 0). The selected variables are dimensionally independent or insufficient to form dimensionless combinations.'
                    )}
                </p>
            `;
            return;
        }

        let html = '<div class="pi-list">';

        groups.forEach((g) => {
            const match = g.match;
            const recognitionHtml = match
                ? `<span class="pi-recognition matched">${t('Reconocido:', 'Recognized:')} <strong>${escapeHtml(match.relationText)}</strong></span>`
                : `<span class="pi-recognition">${t('Grupo independiente de la base canónica', 'Independent group of the canonical basis')}</span>`;

            const expSummary = g.activeExponents
                .map(e => `${e.html}<sup>${e.exp < 0 ? '−' + (-e.exp) : e.exp}</sup>`)
                .join(', ');

            const fullLatex = `${g.symbolLatex} = ${g.latex}`;

            html += `
                <article class="pi-entry">
                    <header class="pi-entry-head">
                        <span class="pi-id">${g.symbolHtml}</span>
                        ${recognitionHtml}
                        <button type="button" class="btn-inline btn-copy-latex" data-latex="${escapeHtml(fullLatex)}">${t('Copiar LaTeX', 'Copy LaTeX')}</button>
                    </header>
                    <div class="pi-formula-block">
                        <div class="math-display">${g.symbolHtml} = ${g.html}</div>
                        <div class="pi-plain-mono"><code>${escapeHtml(g.symbol)} = ${escapeHtml(g.text)}</code></div>
                    </div>
                    <dl class="pi-meta">
                        <dt>${t('Exponentes no nulos', 'Non-zero exponents')}</dt>
                        <dd>${expSummary || t('Ninguno', 'None')}</dd>
            `;

            if (match) {
                const physRatio = (isEn && match.number.physicalRatioEn) ? match.number.physicalRatioEn : match.number.physicalRatio;
                const domain = (isEn && match.number.domainEn) ? match.number.domainEn : match.number.domain;
                const interp = (isEn && match.number.interpretationEn) ? match.number.interpretationEn : match.number.interpretation;
                html += `
                        <dt>${t('Balance físico', 'Physical ratio')}</dt>
                        <dd>${escapeHtml(physRatio)} (${escapeHtml(domain)})</dd>
                        <dt>${t('Interpretación', 'Interpretation')}</dt>
                        <dd>${escapeHtml(interp)}</dd>
                `;
            }

            html += `
                    </dl>
                </article>
            `;
        });

        html += '</div>';

        if (groups.length === 1) {
            html += `
                <p class="functional-note">
                    ${t(
                        `<strong>Relación dimensional:</strong> ${groups[0].symbolHtml} = <var>C</var>. El análisis dimensional determina la estructura de exponentes pero no fija la constante numérica <var>C</var> (requiere teoría física o ensayo experimental).`,
                        `<strong>Dimensional relation:</strong> ${groups[0].symbolHtml} = <var>C</var>. Dimensional analysis determines the exponent structure but does not fix the numerical constant <var>C</var> (requires physical theory or experiment).`
                    )}
                </p>
            `;
        } else {
            const others = groups.slice(1).map(g => g.symbolHtml).join(', ');
            html += `
                <p class="functional-note">
                    ${t(
                        `<strong>Relación funcional general:</strong> ${groups[0].symbolHtml} = Φ(${others}). La base de grupos Π no es única (cualquier conjunto de productos de potencias independientes genera el mismo espacio nulo) y la forma explícita de Φ queda indeterminada por el análisis dimensional solo.`,
                        `<strong>General functional relation:</strong> ${groups[0].symbolHtml} = Φ(${others}). The Π-group basis is not unique (any independent set of power products spans the same nullspace) and the explicit form of Φ remains undetermined by dimensional analysis alone.`
                    )}
                </p>
            `;
        }

        container.innerHTML = html;

        container.querySelectorAll('.btn-copy-latex').forEach(btn => {
            btn.addEventListener('click', () => {
                const latex = btn.getAttribute('data-latex') || '';
                MatrixRenderer.copyToClipboard(latex, btn);
            });
        });
    }

    static copyToClipboard(text, buttonEl) {
        const lang = (typeof getActiveLang === 'function') ? getActiveLang() : 'es';
        const done = () => {
            if (!buttonEl) return;
            const prev = buttonEl.textContent;
            buttonEl.textContent = lang === 'en' ? 'Copied' : 'Copiado';
            buttonEl.disabled = true;
            setTimeout(() => {
                buttonEl.textContent = prev;
                buttonEl.disabled = false;
            }, 1500);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(() => {
                MatrixRenderer.fallbackCopy(text);
                done();
            });
        } else {
            MatrixRenderer.fallbackCopy(text);
            done();
        }
    }

    static fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) { /* noop */ }
        ta.remove();
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MatrixRenderer };
}
