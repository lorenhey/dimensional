/**
 * dimensional — Renderizado HTML semántico de matrices dimensionales,
 * reducción Gauss-Jordan (RREF) y grupos adimensionales Pi.
 * Dominio público — CC0 1.0 Universal.
 */

class MatrixRenderer {
    static renderMatrixTable(containerId, matrixObj) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const { rawMatrix, activeDimensions, quantities, analysis } = matrixObj;
        const { pivotCols = [], freeCols = [] } = analysis || {};

        if (activeDimensions.length === 0 || quantities.length === 0) {
            container.innerHTML = '<p class="muted-note">Todas las variables seleccionadas son adimensionales o no hay variables en el sistema.</p>';
            return;
        }

        let html = `
            <div class="table-scroll">
                <table class="data-table matrix-table">
                    <caption>Matriz dimensional D ∈ ℚ<sup>${matrixObj.m}×${matrixObj.n}</sup> — filas: dimensiones fundamentales SI; columnas: variables del sistema</caption>
                    <thead>
                        <tr>
                            <th scope="col" class="matrix-corner">Dimensión \\ Variable</th>
        `;

        quantities.forEach((q, colIdx) => {
            const isPivot = pivotCols.includes(colIdx);
            const isFree = freeCols.includes(colIdx);
            const roleLabel = isPivot ? 'Pivote' : (isFree ? 'Libre' : '');
            const roleClass = isPivot ? 'col-pivot' : (isFree ? 'col-free' : '');
            html += `
                <th scope="col" class="matrix-col ${roleClass}">
                    <div class="col-sym">${q.html || escapeHtml(q.symbol)}</div>
                    <div class="col-sub">${escapeHtml(q.name)}</div>
                    <div class="col-role">${roleLabel}</div>
                </th>
            `;
        });

        html += '</tr></thead><tbody>';

        activeDimensions.forEach((dimName, rowIdx) => {
            const dimInfo = BASE_DIMENSIONS.find(d => d.id === dimName) || { symbol: dimName, name: dimName, unit: '' };
            html += `
                <tr>
                    <th scope="row" class="matrix-row-head">
                        <span class="mono-sym">[${dimInfo.symbol}]</span>
                        <span class="row-dim-name">${escapeHtml(dimInfo.name)} (${escapeHtml(dimInfo.unit)})</span>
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
                <strong>Variables (n):</strong> ${matrixObj.n} ·
                <strong>Dimensiones activas (m):</strong> ${matrixObj.m} ·
                <strong>Rango algebraico (r):</strong> ${analysis.rank} ·
                <strong>Grupos Π independientes (k = n − r):</strong> ${analysis.numGroups}
            </p>
        `;

        container.innerHTML = html;
    }

    static renderRrefTable(containerId, analysis, quantities) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const { rref, pivotCols, freeCols, steps } = analysis;
        if (!rref || rref.length === 0) {
            container.innerHTML = '<p class="muted-note">Sin filas activas para reducir.</p>';
            return;
        }

        let html = `
            <div class="table-scroll">
                <table class="data-table matrix-table">
                    <caption>Forma escalonada reducida por filas (RREF) en aritmética racional exacta</caption>
                    <thead>
                        <tr>
                            <th scope="col" class="matrix-corner">Fila</th>
        `;

        quantities.forEach((q, colIdx) => {
            const isPivot = pivotCols.includes(colIdx);
            const isFree = freeCols.includes(colIdx);
            const roleClass = isPivot ? 'col-pivot' : (isFree ? 'col-free' : '');
            html += `
                <th scope="col" class="matrix-col ${roleClass}">
                    <div class="col-sym">${q.html || escapeHtml(q.symbol)}</div>
                    <div class="col-role">${isPivot ? 'Pivote' : 'Libre'}</div>
                </th>
            `;
        });

        html += '</tr></thead><tbody>';

        rref.forEach((row, rIdx) => {
            html += `<tr><th scope="row" class="matrix-row-head">F<sub>${rIdx + 1}</sub></th>`;
            row.forEach((cell, cIdx) => {
                const isPivot = pivotCols.includes(cIdx) && rIdx === pivotCols.indexOf(cIdx);
                const isZero = cell.isZero();
                const cls = isPivot ? 'cell-pivot' : (isZero ? 'cell-zero' : 'cell-nonzero');
                html += `<td class="num-cell ${cls}">${cell.toDisplay()}</td>`;
            });
            html += '</tr>';
        });

        html += '</tbody></table></div>';

        // Pasos de eliminación de Gauss-Jordan en <details> nativo
        if (steps && steps.length > 1) {
            html += `
                <details class="steps-details">
                    <summary>Ver derivación paso a paso de Gauss-Jordan (${steps.length - 1} operaciones elementales)</summary>
                    <ol class="steps-list">
            `;
            steps.forEach((step, idx) => {
                html += `<li><div class="step-desc">${idx === 0 ? 'Estado inicial' : escapeHtml(step.desc)}</div>`;
                html += '<div class="table-scroll"><table class="data-table step-table"><tbody>';
                step.matrix.forEach((mRow, rIdx) => {
                    html += `<tr><th scope="row">F<sub>${rIdx + 1}</sub></th>`;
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

        if (!groups || groups.length === 0) {
            container.innerHTML = `
                <p class="muted-note">
                    No existen grupos adimensionales independientes (n − r = 0). Las variables seleccionadas son dimensionalmente independientes entre sí o insuficientes para formar combinaciones adimensionales.
                </p>
            `;
            return;
        }

        let html = '<div class="pi-list">';

        groups.forEach((g) => {
            const match = g.match;
            const recognitionHtml = match
                ? `<span class="pi-recognition matched">Reconocido: <strong>${escapeHtml(match.relationText)}</strong></span>`
                : `<span class="pi-recognition">Grupo independiente de la base canónica</span>`;

            const expSummary = g.activeExponents
                .map(e => `${e.html}<sup>${e.exp < 0 ? '−' + (-e.exp) : e.exp}</sup>`)
                .join(', ');

            const fullLatex = `${g.symbolLatex} = ${g.latex}`;

            html += `
                <article class="pi-entry">
                    <header class="pi-entry-head">
                        <span class="pi-id">${g.symbolHtml}</span>
                        ${recognitionHtml}
                        <button type="button" class="btn-inline btn-copy-latex" data-latex="${escapeHtml(fullLatex)}">Copiar LaTeX</button>
                    </header>
                    <div class="pi-formula-block">
                        <div class="math-display">${g.symbolHtml} = ${g.html}</div>
                        <div class="pi-plain-mono"><code>${escapeHtml(g.symbol)} = ${escapeHtml(g.text)}</code></div>
                    </div>
                    <dl class="pi-meta">
                        <dt>Exponentes no nulos</dt>
                        <dd>${expSummary || 'Ninguno'}</dd>
            `;

            if (match) {
                html += `
                        <dt>Balance físico</dt>
                        <dd>${escapeHtml(match.number.physicalRatio)} (${escapeHtml(match.number.domain)})</dd>
                        <dt>Interpretación</dt>
                        <dd>${escapeHtml(match.number.interpretation)}</dd>
                `;
            }

            html += `
                    </dl>
                </article>
            `;
        });

        html += '</div>';

        // Nota explícita sobre la indeterminación funcional y no unicidad de base
        if (groups.length === 1) {
            html += `
                <p class="functional-note">
                    <strong>Relación dimensional:</strong> ${groups[0].symbolHtml} = <var>C</var>. El análisis dimensional determina la estructura de exponentes pero no fija la constante numérica <var>C</var> (requiere teoría física o ensayo experimental).
                </p>
            `;
        } else {
            const others = groups.slice(1).map(g => g.symbolHtml).join(', ');
            html += `
                <p class="functional-note">
                    <strong>Relación funcional general:</strong> ${groups[0].symbolHtml} = Φ(${others}). La base de grupos Π no es única (cualquier conjunto de productos de potencias independientes genera el mismo espacio nulo) y la forma explícita de Φ queda indeterminada por el análisis dimensional solo.
                </p>
            `;
        }

        container.innerHTML = html;

        // Enlazar botones Copiar LaTeX sin inline onclick
        container.querySelectorAll('.btn-copy-latex').forEach(btn => {
            btn.addEventListener('click', () => {
                const latex = btn.getAttribute('data-latex') || '';
                MatrixRenderer.copyToClipboard(latex, btn);
            });
        });
    }

    static copyToClipboard(text, buttonEl) {
        const done = () => {
            if (!buttonEl) return;
            const prev = buttonEl.textContent;
            buttonEl.textContent = 'Copiado';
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
