/**
 * dimensional — Motor computacional exacto sobre Q (BigInt) para análisis dimensional,
 * teorema Pi de Buckingham, homogeneidad, leyes de potencia y similitud física (ES / EN).
 * Exact rational engine over Q (BigInt) for dimensional analysis, Buckingham Pi theorem,
 * homogeneity, power laws, and physical similarity (ES / EN).
 * Dominio público / Public domain — CC0 1.0 Universal.
 */

function getActiveLang(explicitLang) {
    if (explicitLang === 'en' || explicitLang === 'es') return explicitLang;
    if (typeof window !== 'undefined' && window.DIMENSIONAL_LANG === 'en') return 'en';
    return 'es';
}

function localizedText(es, en, explicitLang) {
    return getActiveLang(explicitLang) === 'en' ? en : es;
}

const SUPERSCRIPT_MAP = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '-': '⁻', '/': '⁄', '(': '⁽', ')': '⁾'
};

function toSuperscript(str) {
    return String(str).split('').map(ch => SUPERSCRIPT_MAP[ch] || ch).join('');
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

class Rational {
    constructor(num = 0n, den = 1n) {
        if (num instanceof Rational) {
            this.num = num.num;
            this.den = num.den;
            return;
        }
        if (typeof num === 'number') num = BigInt(Math.round(num));
        else if (typeof num === 'string') num = BigInt(num.trim());

        if (typeof den === 'number') den = BigInt(Math.round(den));
        else if (typeof den === 'string') den = BigInt(den.trim());

        if (den === 0n) throw new Error(localizedText("División por cero en aritmética racional.", "Division by zero in rational arithmetic."));
        if (den < 0n) {
            num = -num;
            den = -den;
        }
        const g = Rational.gcd(Rational.abs(num), den);
        this.num = num / g;
        this.den = den / g;
    }

    static gcd(a, b) {
        a = Rational.abs(a);
        b = Rational.abs(b);
        while (b !== 0n) {
            const temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    static lcm(a, b) {
        if (a === 0n || b === 0n) return 0n;
        return Rational.abs(a * b) / Rational.gcd(a, b);
    }

    static abs(n) {
        return n < 0n ? -n : n;
    }

    static fromNumber(val) {
        if (val instanceof Rational) return val;
        if (typeof val === 'string') {
            const trimmed = val.trim();
            if (trimmed.includes('/')) {
                const [n, d] = trimmed.split('/');
                return new Rational(n, d);
            }
            val = Number(trimmed);
        }
        if (!Number.isFinite(val)) throw new Error(localizedText(`Valor numérico inválido: ${val}`, `Invalid numeric value: ${val}`));
        if (Number.isInteger(val)) return new Rational(BigInt(val), 1n);
        const s = val.toString();
        if (s.includes('e') || s.includes('E')) {
            const fixed = val.toFixed(10).replace(/0+$/, '').replace(/\.$/, '');
            return Rational.fromNumber(fixed);
        }
        const parts = s.split('.');
        if (parts.length === 1) return new Rational(BigInt(parts[0]), 1n);
        const decPlaces = parts[1].length;
        const den = 10n ** BigInt(decPlaces);
        const intPart = BigInt(parts[0]);
        const fracPart = BigInt(parts[1]);
        const num = val < 0
            ? -(Rational.abs(intPart) * den + fracPart)
            : intPart * den + fracPart;
        return new Rational(num, den);
    }

    add(o) {
        const other = o instanceof Rational ? o : Rational.fromNumber(o);
        return new Rational(this.num * other.den + other.num * this.den, this.den * other.den);
    }

    sub(o) {
        const other = o instanceof Rational ? o : Rational.fromNumber(o);
        return new Rational(this.num * other.den - other.num * this.den, this.den * other.den);
    }

    mul(o) {
        const other = o instanceof Rational ? o : Rational.fromNumber(o);
        return new Rational(this.num * other.num, this.den * other.den);
    }

    div(o) {
        const other = o instanceof Rational ? o : Rational.fromNumber(o);
        if (other.isZero()) throw new Error(localizedText("División por cero.", "Division by zero."));
        return new Rational(this.num * other.den, this.den * other.num);
    }

    neg() {
        return new Rational(-this.num, this.den);
    }

    isZero() {
        return this.num === 0n;
    }

    isPositive() {
        return this.num > 0n;
    }

    isNegative() {
        return this.num < 0n;
    }

    isOne() {
        return this.num === 1n && this.den === 1n;
    }

    eq(o) {
        const other = o instanceof Rational ? o : Rational.fromNumber(o);
        return this.num === other.num && this.den === other.den;
    }

    toNumber() {
        return Number(this.num) / Number(this.den);
    }

    toString() {
        if (this.den === 1n) return this.num.toString();
        return `${this.num}/${this.den}`;
    }

    toDisplay() {
        const s = this.toString();
        return s.replace('-', '−');
    }

    toLatex() {
        if (this.den === 1n) return this.num.toString();
        if (this.num < 0n) return `-\\frac{${-this.num}}{${this.den}}`;
        return `\\frac{${this.num}}{${this.den}}`;
    }
}

class Dimension {
    constructor(vector = {}) {
        this._vector = {};
        for (const [k, v] of Object.entries(vector)) {
            let rat;
            if (v instanceof Rational) rat = v;
            else if (typeof v === 'bigint') rat = new Rational(v, 1n);
            else rat = Rational.fromNumber(v);
            if (rat && !rat.isZero()) {
                this._vector[k] = rat;
            }
        }
    }

    static dimensionless() {
        return new Dimension();
    }

    isDimensionless() {
        return Object.keys(this._vector).length === 0;
    }

    get(dimName) {
        return this._vector[dimName] || new Rational(0n);
    }

    mul(other) {
        if (!(other instanceof Dimension)) throw new TypeError(localizedText("Solo se pueden multiplicar Dimensiones entre sí.", "Only Dimension instances can be multiplied."));
        const newVec = { ...this._vector };
        for (const [k, v] of Object.entries(other._vector)) {
            const cur = newVec[k] || new Rational(0n);
            const sum = cur.add(v);
            if (sum.isZero()) delete newVec[k];
            else newVec[k] = sum;
        }
        return new Dimension(newVec);
    }

    div(other) {
        if (!(other instanceof Dimension)) throw new TypeError(localizedText("Solo se pueden dividir Dimensiones entre sí.", "Only Dimension instances can be divided."));
        const newVec = { ...this._vector };
        for (const [k, v] of Object.entries(other._vector)) {
            const cur = newVec[k] || new Rational(0n);
            const diff = cur.sub(v);
            if (diff.isZero()) delete newVec[k];
            else newVec[k] = diff;
        }
        return new Dimension(newVec);
    }

    pow(exponent) {
        const exp = exponent instanceof Rational ? exponent : Rational.fromNumber(exponent);
        if (exp.isZero()) return Dimension.dimensionless();
        const newVec = {};
        for (const [k, v] of Object.entries(this._vector)) {
            const prod = v.mul(exp);
            if (!prod.isZero()) newVec[k] = prod;
        }
        return new Dimension(newVec);
    }

    eq(other) {
        if (!(other instanceof Dimension)) return false;
        const keys1 = Object.keys(this._vector);
        const keys2 = Object.keys(other._vector);
        if (keys1.length !== keys2.length) return false;
        for (const k of keys1) {
            const v1 = this._vector[k];
            const v2 = other._vector[k];
            if (!v2 || !v1.eq(v2)) return false;
        }
        return true;
    }

    toString() {
        if (this.isDimensionless()) return '[1]';
        const order = [
            { k: 'M', s: 'M' },
            { k: 'L', s: 'L' },
            { k: 'T', s: 'T' },
            { k: 'Theta', s: 'Θ' },
            { k: 'I', s: 'I' },
            { k: 'N', s: 'N' },
            { k: 'J', s: 'J' }
        ];
        const parts = [];
        for (const d of order) {
            if (this._vector[d.k]) {
                const exp = this._vector[d.k];
                if (exp.isOne()) parts.push(d.s);
                else parts.push(`${d.s}${toSuperscript(exp.toString())}`);
            }
        }
        return `[${parts.join(' ')}]`;
    }

    toAscii() {
        if (this.isDimensionless()) return '[1]';
        const order = ['M', 'L', 'T', 'Theta', 'I', 'N', 'J'];
        const parts = [];
        for (const d of order) {
            if (this._vector[d]) {
                const exp = this._vector[d];
                if (exp.isOne()) parts.push(d);
                else parts.push(`${d}^(${exp.toString()})`);
            }
        }
        return `[${parts.join(' ')}]`;
    }

    toHtml() {
        if (this.isDimensionless()) return '[1]';
        const order = [
            { k: 'M', s: 'M' },
            { k: 'L', s: 'L' },
            { k: 'T', s: 'T' },
            { k: 'Theta', s: 'Θ' },
            { k: 'I', s: 'I' },
            { k: 'N', s: 'N' },
            { k: 'J', s: 'J' }
        ];
        const parts = [];
        for (const d of order) {
            if (this._vector[d.k]) {
                const exp = this._vector[d.k];
                if (exp.isOne()) parts.push(d.s);
                else parts.push(`${d.s}<sup>${exp.toDisplay()}</sup>`);
            }
        }
        return `[${parts.join(' ')}]`;
    }

    toLatex() {
        if (this.isDimensionless()) return '1';
        const order = [
            { k: 'M', s: '\\mathsf{M}' },
            { k: 'L', s: '\\mathsf{L}' },
            { k: 'T', s: '\\mathsf{T}' },
            { k: 'Theta', s: '\\Theta' },
            { k: 'I', s: '\\mathsf{I}' },
            { k: 'N', s: '\\mathsf{N}' },
            { k: 'J', s: '\\mathsf{J}' }
        ];
        const parts = [];
        for (const d of order) {
            if (this._vector[d.k]) {
                const exp = this._vector[d.k];
                if (exp.isOne()) parts.push(d.s);
                else parts.push(`${d.s}^{${exp.toLatex()}}`);
            }
        }
        return parts.join(' \\, ');
    }
}

class CatalogMatcher {
    static canonicalRole(quantityId) {
        if (typeof QUANTITY_CANONICAL_ROLE !== 'undefined' && QUANTITY_CANONICAL_ROLE[quantityId]) {
            return QUANTITY_CANONICAL_ROLE[quantityId];
        }
        return quantityId;
    }

    /**
     * Compara algebraicamente un mapa { quantityId: Rational | number } (solo exponentes no nulos)
     * contra todas las firmas del catálogo de números adimensionales.
     * Dos monomios son equivalentes si sus vectores de exponentes son múltiplos racionales no nulos:
     *   actual = power * signature
     */
    static matchExponents(expByQuantityId, explicitLang) {
        if (typeof DIMENSIONLESS_NUMBERS === 'undefined') return null;
        const lang = getActiveLang(explicitLang);

        // Normalizar mapa por rol canónico eliminando exponentes nulos
        const actual = {};
        for (const [qId, rawExp] of Object.entries(expByQuantityId)) {
            const rat = rawExp instanceof Rational ? rawExp : Rational.fromNumber(rawExp);
            if (rat.isZero()) continue;
            const role = CatalogMatcher.canonicalRole(qId);
            actual[role] = actual[role] ? actual[role].add(rat) : rat;
            if (actual[role].isZero()) delete actual[role];
        }

        const actualKeys = Object.keys(actual);
        if (actualKeys.length === 0) return null;

        for (const num of DIMENSIONLESS_NUMBERS) {
            if (!num.signatures || num.signatures.length === 0) continue;

            for (const sig of num.signatures) {
                const sigRat = {};
                for (const [k, v] of Object.entries(sig)) {
                    const role = CatalogMatcher.canonicalRole(k);
                    const r = Rational.fromNumber(v);
                    if (!r.isZero()) sigRat[role] = r;
                }

                const sigKeys = Object.keys(sigRat);
                if (sigKeys.length !== actualKeys.length) continue;

                let ratio = null;
                let matches = true;
                for (const k of sigKeys) {
                    if (!actual[k]) {
                        matches = false;
                        break;
                    }
                    const r = actual[k].div(sigRat[k]);
                    if (ratio === null) {
                        ratio = r;
                    } else if (!ratio.eq(r)) {
                        matches = false;
                        break;
                    }
                }

                if (matches && ratio !== null && !ratio.isZero()) {
                    return {
                        number: num,
                        power: ratio,
                        relationText: CatalogMatcher.describeRelation(num, ratio, lang)
                    };
                }
            }
        }

        return null;
    }

    static describeRelation(num, power, explicitLang) {
        const lang = getActiveLang(explicitLang);
        const name = (lang === 'en' && num.nameEn) ? num.nameEn : num.name;
        if (power.eq(new Rational(1n))) {
            return `${name} (${num.symbol})`;
        }
        if (power.eq(new Rational(-1n))) {
            return lang === 'en'
                ? `Inverse of ${name} (${num.symbol}⁻¹)`
                : `Inverso de ${name} (${num.symbol}⁻¹)`;
        }
        return lang === 'en'
            ? `${name} to the power ${power.toDisplay()} (${num.symbol}${toSuperscript(power.toString())})`
            : `${name} elevado a ${power.toDisplay()} (${num.symbol}${toSuperscript(power.toString())})`;
    }
}

class DimensionalMatrix {
    constructor(quantities) {
        this.quantities = quantities; // Array of { id, symbol, html, latex, name, dimension: Dimension }
        this.variables = quantities.map(q => q.symbol || q.id);

        const activeSet = new Set();
        const baseOrder = ['M', 'L', 'T', 'Theta', 'I', 'N', 'J'];
        for (const q of quantities) {
            for (const d of baseOrder) {
                if (q.dimension.get(d) && !q.dimension.get(d).isZero()) {
                    activeSet.add(d);
                }
            }
        }
        this.activeDimensions = baseOrder.filter(d => activeSet.has(d));

        this.rawMatrix = [];
        for (const dim of this.activeDimensions) {
            const row = [];
            for (const q of quantities) {
                row.push(q.dimension.get(dim));
            }
            this.rawMatrix.push(row);
        }

        this.m = this.activeDimensions.length;
        this.n = this.quantities.length;
        this.analysis = this.computeNullspace();
    }

    computeRREF() {
        if (this.m === 0 || this.n === 0) {
            return { rref: [], pivotCols: [], rank: 0, steps: [] };
        }

        const A = this.rawMatrix.map(row => row.map(cell => new Rational(cell.num, cell.den)));
        const steps = [];
        let lead = 0;
        const pivotCols = [];

        steps.push({
            desc: 'Matriz dimensional inicial D',
            descEn: 'Initial dimensional matrix D',
            matrix: A.map(r => r.map(c => new Rational(c.num, c.den)))
        });

        for (let r = 0; r < this.m; r++) {
            if (lead >= this.n) break;
            let i = r;
            while (i < this.m && A[i][lead].isZero()) i++;
            if (i === this.m) {
                lead++;
                r--;
                continue;
            }

            if (i !== r) {
                const temp = A[i];
                A[i] = A[r];
                A[r] = temp;
                steps.push({
                    desc: `Intercambio de filas: F${r + 1} ↔ F${i + 1}`,
                    descEn: `Row swap: R${r + 1} ↔ R${i + 1}`,
                    matrix: A.map(row => row.map(c => new Rational(c.num, c.den)))
                });
            }

            const pivot = A[r][lead];
            if (!pivot.isOne()) {
                for (let j = 0; j < this.n; j++) {
                    A[r][j] = A[r][j].div(pivot);
                }
                steps.push({
                    desc: `Normalización de pivote: F${r + 1} ← F${r + 1} / (${pivot.toDisplay()})`,
                    descEn: `Pivot normalization: R${r + 1} ← R${r + 1} / (${pivot.toDisplay()})`,
                    matrix: A.map(row => row.map(c => new Rational(c.num, c.den)))
                });
            }

            for (let row = 0; row < this.m; row++) {
                if (row !== r && !A[row][lead].isZero()) {
                    const factor = A[row][lead];
                    for (let j = 0; j < this.n; j++) {
                        A[row][j] = A[row][j].sub(factor.mul(A[r][j]));
                    }
                    steps.push({
                        desc: `Eliminación: F${row + 1} ← F${row + 1} − (${factor.toDisplay()}) · F${r + 1}`,
                        descEn: `Elimination: R${row + 1} ← R${row + 1} − (${factor.toDisplay()}) · R${r + 1}`,
                        matrix: A.map(rw => rw.map(c => new Rational(c.num, c.den)))
                    });
                }
            }

            pivotCols.push(lead);
            lead++;
        }

        return {
            rref: A,
            pivotCols,
            rank: pivotCols.length,
            steps
        };
    }

    computeNullspace() {
        const { rref: A, pivotCols, rank, steps } = this.computeRREF();
        const freeCols = [];
        for (let j = 0; j < this.n; j++) {
            if (!pivotCols.includes(j)) freeCols.push(j);
        }

        const basis = [];
        for (const f of freeCols) {
            const vec = new Array(this.n).fill(null).map(() => new Rational(0n));
            vec[f] = new Rational(1n);
            for (let i = 0; i < pivotCols.length; i++) {
                const p = pivotCols[i];
                vec[p] = A[i][f].neg();
            }

            let lcmDen = 1n;
            for (const val of vec) {
                lcmDen = Rational.lcm(lcmDen, val.den);
            }
            const intVec = vec.map(val => (val.num * lcmDen) / val.den);
            let gcdNum = 0n;
            for (const val of intVec) {
                if (val !== 0n) gcdNum = Rational.gcd(gcdNum, Rational.abs(val));
            }
            let canonical = intVec.map(val => (gcdNum > 0n ? val / gcdNum : val));

            if (canonical[f] < 0n) {
                canonical = canonical.map(v => -v);
            }

            basis.push({
                rawVec: vec,
                canonical: canonical.map(v => Number(v)),
                freeCol: f,
                freeVar: this.variables[f]
            });
        }

        const groups = basis.map((b, idx) => this.buildPiGroup(b.canonical, idx + 1));

        return {
            rank,
            numVariables: this.n,
            numDimensions: this.m,
            numGroups: freeCols.length,
            pivotCols,
            freeCols,
            pivotVars: pivotCols.map(c => this.variables[c]),
            freeVars: freeCols.map(c => this.variables[c]),
            rref: A,
            steps,
            basis,
            groups
        };
    }

    buildPiGroup(exponents, groupIndex) {
        const numLatexTerms = [];
        const denLatexTerms = [];
        const numHtmlTerms = [];
        const denHtmlTerms = [];
        const numTextTerms = [];
        const denTextTerms = [];
        const expById = {};
        const activeExponents = [];

        for (let i = 0; i < exponents.length; i++) {
            const exp = exponents[i];
            const q = this.quantities[i];
            const sym = q.symbol || q.id;
            const symHtml = q.html || `<var>${escapeHtml(sym)}</var>`;
            const symLatex = q.latex || sym;

            expById[q.id] = exp;
            if (exp !== 0) {
                activeExponents.push({ id: q.id, name: q.name, nameEn: q.nameEn || q.name, symbol: sym, html: symHtml, exp });
            }

            if (exp > 0) {
                if (exp === 1) {
                    numLatexTerms.push(symLatex);
                    numHtmlTerms.push(symHtml);
                    numTextTerms.push(sym);
                } else {
                    numLatexTerms.push(`${symLatex}^{${exp}}`);
                    numHtmlTerms.push(`${symHtml}<sup>${exp}</sup>`);
                    numTextTerms.push(`${sym}${toSuperscript(exp)}`);
                }
            } else if (exp < 0) {
                const posExp = -exp;
                if (posExp === 1) {
                    denLatexTerms.push(symLatex);
                    denHtmlTerms.push(symHtml);
                    denTextTerms.push(sym);
                } else {
                    denLatexTerms.push(`${symLatex}^{${posExp}}`);
                    denHtmlTerms.push(`${symHtml}<sup>${posExp}</sup>`);
                    denTextTerms.push(`${sym}${toSuperscript(posExp)}`);
                }
            }
        }

        const numLatex = numLatexTerms.join(' \\cdot ');
        const denLatex = denLatexTerms.join(' \\cdot ');
        const numHtml = numHtmlTerms.join(' · ');
        const denHtml = denHtmlTerms.join(' · ');
        const numText = numTextTerms.join(' · ');
        const denText = denTextTerms.join(' · ');

        let latexFormula = '';
        let htmlFormula = '';
        let textFormula = '';

        if (numLatexTerms.length === 0) {
            latexFormula = denLatexTerms.length > 0 ? `\\frac{1}{${denLatex}}` : '1';
            htmlFormula = denHtmlTerms.length > 0
                ? `<span class="math-frac"><span class="math-num">1</span><span class="math-den">${denHtml}</span></span>`
                : '1';
            textFormula = denTextTerms.length > 0 ? `1 / (${denText})` : '1';
        } else if (denLatexTerms.length === 0) {
            latexFormula = numLatex;
            htmlFormula = numHtml;
            textFormula = numText;
        } else {
            latexFormula = `\\frac{${numLatex}}{${denLatex}}`;
            htmlFormula = `<span class="math-frac"><span class="math-num">${numHtml}</span><span class="math-den">${denHtml}</span></span>`;
            const leftStr = numTextTerms.length > 1 ? `(${numText})` : numText;
            const rightStr = denTextTerms.length > 1 ? `(${denText})` : denText;
            textFormula = `${leftStr} / ${rightStr}`;
        }

        const match = CatalogMatcher.matchExponents(expById);

        return {
            index: groupIndex,
            symbol: `Π_${groupIndex}`,
            symbolHtml: `Π<sub>${groupIndex}</sub>`,
            symbolLatex: `\\Pi_{${groupIndex}}`,
            latex: latexFormula,
            html: htmlFormula,
            text: textFormula,
            exponents: expById,
            activeExponents,
            match
        };
    }
}

class EquationParser {
    static tokenize(expr) {
        const tokens = [];
        let i = 0;
        while (i < expr.length) {
            const c = expr[i];
            if (/\s/.test(c)) {
                i++;
                continue;
            }
            if (/[0-9]/.test(c) || (c === '.' && i + 1 < expr.length && /[0-9]/.test(expr[i + 1]))) {
                let numStr = c;
                i++;
                while (i < expr.length && /[0-9.]/.test(expr[i])) {
                    numStr += expr[i];
                    i++;
                }
                tokens.push({ type: 'NUMBER', value: numStr });
                continue;
            }
            if (/[a-zA-Z_α-ωΑ-ΩΔρμνσαβωεΘλ]/.test(c)) {
                let ident = c;
                i++;
                while (i < expr.length && /[a-zA-Z0-9_α-ωΑ-ΩΔρμνσαβωεΘλ]/.test(expr[i])) {
                    ident += expr[i];
                    i++;
                }
                tokens.push({ type: 'IDENT', value: ident });
                continue;
            }
            if (c === '+' || c === '-' || c === '*' || c === '/' || c === '^' || c === '(' || c === ')') {
                tokens.push({ type: c, value: c });
                i++;
                continue;
            }
            throw new Error(localizedText(`Carácter inesperado en la expresión: '${c}'.`, `Unexpected character in expression: '${c}'.`));
        }
        return tokens;
    }

    static lookupQuantity(name) {
        if (typeof PHYSICAL_QUANTITIES === 'undefined') return null;
        return PHYSICAL_QUANTITIES.find(q =>
            q.id === name ||
            q.symbol === name ||
            (q.aliases && q.aliases.includes(name))
        ) || null;
    }

    static mergeMonomial(a, b, sign = 1) {
        if (!a || !b) return null;
        const out = { ...a };
        for (const [k, v] of Object.entries(b)) {
            const delta = sign > 0 ? v : v.neg();
            const cur = out[k] || new Rational(0n);
            const sum = cur.add(delta);
            if (sum.isZero()) delete out[k];
            else out[k] = sum;
        }
        return out;
    }

    static scaleMonomial(m, expRat) {
        if (!m) return null;
        if (expRat.isZero()) return {};
        const out = {};
        for (const [k, v] of Object.entries(m)) {
            const p = v.mul(expRat);
            if (!p.isZero()) out[k] = p;
        }
        return out;
    }

    /**
     * Evalúa una expresión algebraica devolviendo dimensión exacta,
     * valor racional si es puramente numérica y mapa monomial si aplica.
     * Gramática:
     *   E -> T ( ('+' | '-') T )*
     *   T -> P ( ('*' | '/') P )*
     *   P -> F ( '^' F )?
     *   F -> NUMBER | 'sqrt' '(' E ')' | IDENT | '(' E ')' | ('+' | '-') F
     */
    static evaluateDetailed(expr, context = {}) {
        const tokens = EquationParser.tokenize(expr);
        if (tokens.length === 0) throw new Error(localizedText('Expresión vacía.', 'Empty expression.'));
        let pos = 0;

        function peek() {
            return tokens[pos] || null;
        }

        function consume(expectedType) {
            const tok = tokens[pos];
            if (!tok) throw new Error(localizedText(`Se esperaba '${expectedType}' pero la expresión terminó antes.`, `Expected '${expectedType}' but reached end of expression.`));
            if (expectedType && tok.type !== expectedType) {
                throw new Error(localizedText(`Se esperaba '${expectedType}', pero se encontró '${tok.value}'.`, `Expected '${expectedType}', found '${tok.value}'.`));
            }
            pos++;
            return tok;
        }

        function parseE() {
            let left = parseT();
            while (peek() && (peek().type === '+' || peek().type === '-')) {
                const op = consume().type;
                const right = parseT();
                if (!left.dim.eq(right.dim)) {
                    throw new Error(localizedText(
                        `Incompatibilidad dimensional en '${op}': el término izquierdo tiene dimensión ${left.dim.toString()} y el derecho ${right.dim.toString()}.`,
                        `Dimensional mismatch in '${op}': left term has dimension ${left.dim.toString()} and right term has ${right.dim.toString()}.`
                    ));
                }
                let val = null;
                if (left.val !== null && right.val !== null) {
                    val = op === '+' ? left.val.add(right.val) : left.val.sub(right.val);
                }
                left = {
                    dim: left.dim,
                    val,
                    monomial: null, // Una suma no es un monomio puro
                    terms: [...left.terms, ...right.terms]
                };
            }
            return left;
        }

        function parseT() {
            let left = parseP();
            while (peek() && (peek().type === '*' || peek().type === '/')) {
                const op = consume().type;
                const right = parseP();
                const dim = op === '*' ? left.dim.mul(right.dim) : left.dim.div(right.dim);
                let val = null;
                if (left.val !== null && right.val !== null) {
                    val = op === '*' ? left.val.mul(right.val) : left.val.div(right.val);
                }
                const monomial = EquationParser.mergeMonomial(left.monomial, right.monomial, op === '*' ? 1 : -1);
                left = { dim, val, monomial, terms: [...left.terms, ...right.terms] };
            }
            return left;
        }

        function parseP() {
            let left = parseF();
            if (peek() && peek().type === '^') {
                consume('^');
                const expNode = parseF();
                if (!expNode.dim.isDimensionless()) {
                    throw new Error(localizedText(
                        `El exponente debe ser adimensional; se obtuvo ${expNode.dim.toString()}.`,
                        `Exponent must be dimensionless; got ${expNode.dim.toString()}.`
                    ));
                }
                if (expNode.val === null) {
                    throw new Error(localizedText(
                        'El exponente debe evaluarse a un número racional explícito (p. ej. 2, -1, 1/2).',
                        'Exponent must evaluate to an explicit rational number (e.g. 2, -1, 1/2).'
                    ));
                }
                const expRat = expNode.val;
                const dim = left.dim.pow(expRat);
                let val = null;
                if (left.val !== null && expRat.den === 1n) {
                    const n = Number(expRat.num);
                    if (Math.abs(n) <= 20) {
                        let acc = new Rational(1n);
                        for (let k = 0; k < Math.abs(n); k++) acc = acc.mul(left.val);
                        val = n >= 0 ? acc : new Rational(1n).div(acc);
                    }
                }
                const monomial = EquationParser.scaleMonomial(left.monomial, expRat);
                left = { dim, val, monomial, terms: left.terms };
            }
            return left;
        }

        function parseF() {
            const tok = peek();
            if (!tok) throw new Error(localizedText('Expresión incompleta.', 'Incomplete expression.'));

            if (tok.type === '+') {
                consume('+');
                return parseF();
            }
            if (tok.type === '-') {
                consume('-');
                const node = parseF();
                return {
                    dim: node.dim,
                    val: node.val !== null ? node.val.neg() : null,
                    monomial: node.monomial,
                    terms: node.terms
                };
            }
            if (tok.type === 'NUMBER') {
                consume('NUMBER');
                return {
                    dim: Dimension.dimensionless(),
                    val: Rational.fromNumber(tok.value),
                    monomial: {},
                    terms: []
                };
            }
            if (tok.type === '(') {
                consume('(');
                const node = parseE();
                consume(')');
                return node;
            }
            if (tok.type === 'IDENT') {
                consume('IDENT');
                const name = tok.value;

                // Función sqrt(...)
                if (name === 'sqrt' && peek() && peek().type === '(') {
                    consume('(');
                    const inner = parseE();
                    consume(')');
                    const half = new Rational(1n, 2n);
                    return {
                        dim: inner.dim.pow(half),
                        val: null,
                        monomial: EquationParser.scaleMonomial(inner.monomial, half),
                        terms: inner.terms
                    };
                }

                // Constantes adimensionales conocidas
                if (name === 'pi' || name === 'π' || name === 'e') {
                    return {
                        dim: Dimension.dimensionless(),
                        val: null,
                        monomial: {},
                        terms: []
                    };
                }

                if (context[name]) {
                    const d = context[name];
                    const dim = d instanceof Dimension ? d : new Dimension(d);
                    return { dim, val: null, monomial: { [name]: new Rational(1n) }, terms: [{ token: name, dim }] };
                }

                const match = EquationParser.lookupQuantity(name);
                if (match) {
                    const dim = new Dimension(match.dimension);
                    return {
                        dim,
                        val: null,
                        monomial: { [match.id]: new Rational(1n) },
                        terms: [{ token: name, name: match.name, nameEn: match.nameEn || match.name, symbol: match.symbol, html: match.html, dim }]
                    };
                }
                throw new Error(localizedText(`Variable física desconocida: '${name}'. Consultá los símbolos disponibles en el catálogo.`, `Unknown physical variable: '${name}'. Check the available symbols in the catalog.`));
            }
            throw new Error(localizedText(`Token no reconocido: '${tok.value}'.`, `Unrecognized token: '${tok.value}'.`));
        }

        const res = parseE();
        if (pos < tokens.length) {
            throw new Error(localizedText(`Tokens adicionales no procesados: '${tokens.slice(pos).map(t => t.value).join(' ')}'.`, `Unprocessed trailing tokens: '${tokens.slice(pos).map(t => t.value).join(' ')}'.`));
        }
        return res;
    }

    static evaluate(expr, context = {}) {
        return EquationParser.evaluateDetailed(expr, context).dim;
    }

    static findCompatibleQuantities(dim) {
        if (typeof PHYSICAL_QUANTITIES === 'undefined') return [];
        return PHYSICAL_QUANTITIES.filter(q => new Dimension(q.dimension).eq(dim));
    }

    static checkEquation(equationStr, context = {}) {
        const parts = equationStr.split('=');
        if (parts.length !== 2) {
            throw new Error(localizedText("La ecuación debe contener exactamente un signo '=' separando ambos miembros.", "Equation must contain exactly one '=' sign separating both sides."));
        }
        const lhsStr = parts[0].trim();
        const rhsStr = parts[1].trim();
        const lhsRes = EquationParser.evaluateDetailed(lhsStr, context);
        const rhsRes = EquationParser.evaluateDetailed(rhsStr, context);
        const isHomogeneous = lhsRes.dim.eq(rhsRes.dim);
        const diffDim = isHomogeneous ? Dimension.dimensionless() : lhsRes.dim.div(rhsRes.dim);

        return {
            equation: equationStr,
            lhsStr,
            rhsStr,
            lhsDim: lhsRes.dim,
            rhsDim: rhsRes.dim,
            lhsTerms: lhsRes.terms,
            rhsTerms: rhsRes.terms,
            lhsMatches: EquationParser.findCompatibleQuantities(lhsRes.dim),
            rhsMatches: EquationParser.findCompatibleQuantities(rhsRes.dim),
            isHomogeneous,
            diffDim,
            diffMatches: isHomogeneous ? [] : EquationParser.findCompatibleQuantities(diffDim)
        };
    }

    static analyzeExpression(exprStr, context = {}) {
        const res = EquationParser.evaluateDetailed(exprStr, context);
        const compatibleQuantities = EquationParser.findCompatibleQuantities(res.dim);
        const dimensionlessMatch = (res.dim.isDimensionless() && res.monomial)
            ? CatalogMatcher.matchExponents(res.monomial)
            : null;

        return {
            expression: exprStr,
            dim: res.dim,
            isDimensionless: res.dim.isDimensionless(),
            terms: res.terms,
            compatibleQuantities,
            dimensionlessMatch
        };
    }
}

class PowerLawSolver {
    /**
     * Resuelve Y = C · X_1^(a_1) · X_2^(a_2) · ... en aritmética racional exacta.
     * Incluye TODAS las dimensiones activas presentes en la unión (base ∪ objetivo).
     */
    static solve(targetQuantity, basisQuantities, explicitLang) {
        const lang = getActiveLang(explicitLang);
        if (!basisQuantities || basisQuantities.length === 0) {
            return {
                possible: false,
                message: localizedText('Seleccioná al menos una variable base.', 'Select at least one basis variable.', lang)
            };
        }

        const baseOrder = ['M', 'L', 'T', 'Theta', 'I', 'N', 'J'];
        const activeSet = new Set();
        const allQuantities = [...basisQuantities, targetQuantity];
        for (const q of allQuantities) {
            for (const d of baseOrder) {
                if (!q.dimension.get(d).isZero()) activeSet.add(d);
            }
        }
        const activeDims = baseOrder.filter(d => activeSet.has(d));
        const m = activeDims.length;
        const n = basisQuantities.length;

        if (m === 0) {
            return {
                possible: false,
                message: localizedText('Todas las variables seleccionadas son adimensionales.', 'All selected variables are dimensionless.', lang)
            };
        }

        // Matriz aumentada [A | b]
        const aug = activeDims.map(dimName => {
            const row = basisQuantities.map(q => q.dimension.get(dimName));
            row.push(targetQuantity.dimension.get(dimName));
            return row;
        });

        let lead = 0;
        const pivotCols = [];
        for (let r = 0; r < m; r++) {
            if (lead >= n) break;
            let i = r;
            while (i < m && aug[i][lead].isZero()) i++;
            if (i === m) {
                lead++;
                r--;
                continue;
            }
            if (i !== r) {
                const temp = aug[i];
                aug[i] = aug[r];
                aug[r] = temp;
            }

            const pivot = aug[r][lead];
            for (let j = 0; j <= n; j++) aug[r][j] = aug[r][j].div(pivot);

            for (let row = 0; row < m; row++) {
                if (row !== r && !aug[row][lead].isZero()) {
                    const factor = aug[row][lead];
                    for (let j = 0; j <= n; j++) {
                        aug[row][j] = aug[row][j].sub(factor.mul(aug[r][j]));
                    }
                }
            }
            pivotCols.push(lead);
            lead++;
        }

        // Comprobar consistencia de [A | b]
        for (let r = 0; r < m; r++) {
            let allZeros = true;
            for (let j = 0; j < n; j++) {
                if (!aug[r][j].isZero()) {
                    allZeros = false;
                    break;
                }
            }
            if (allZeros && !aug[r][n].isZero()) {
                // Identificar dimensiones faltantes en la base
                const missingDims = activeDims.filter(d =>
                    !targetQuantity.dimension.get(d).isZero() &&
                    basisQuantities.every(q => q.dimension.get(d).isZero())
                );
                const detail = missingDims.length > 0
                    ? localizedText(
                        ` Dimensiones presentes en el objetivo pero ausentes en la base: [${missingDims.join(', ')}].`,
                        ` Dimensions present in the target but absent from the basis: [${missingDims.join(', ')}].`,
                        lang
                    )
                    : localizedText(
                        ' Las dimensiones de la base no generan la dimensión objetivo.',
                        ' The basis dimensions do not span the target dimension.',
                        lang
                    );
                return {
                    possible: false,
                    message: localizedText(
                        `No existe combinación exponencial dimensionalmente compatible.${detail}`,
                        `No dimensionally consistent power-law combination exists.${detail}`,
                        lang
                    )
                };
            }
        }

        const freeCols = [];
        for (let j = 0; j < n; j++) {
            if (!pivotCols.includes(j)) freeCols.push(j);
        }

        // Solución particular (fijando exponentes libres en 0)
        const particular = basisQuantities.map(() => new Rational(0n));
        for (let i = 0; i < pivotCols.length; i++) {
            particular[pivotCols[i]] = aug[i][n];
        }

        const entries = basisQuantities.map((q, idx) => ({
            id: q.id,
            name: q.name,
            nameEn: q.nameEn || q.name,
            symbol: q.symbol || q.id,
            html: q.html || `<var>${escapeHtml(q.symbol || q.id)}</var>`,
            latex: q.latex || q.symbol || q.id,
            dimension: q.dimension,
            exponent: particular[idx],
            isFree: freeCols.includes(idx)
        }));

        const targetHtml = targetQuantity.html || `<var>${escapeHtml(targetQuantity.symbol || targetQuantity.id)}</var>`;
        const targetLatex = targetQuantity.latex || targetQuantity.symbol || targetQuantity.id;

        const buildFormulaHtml = () => {
            const parts = ['<var>C</var>'];
            for (const item of entries) {
                if (item.exponent.isZero()) continue;
                if (item.exponent.isOne()) parts.push(item.html);
                else parts.push(`${item.html}<sup>${item.exponent.toDisplay()}</sup>`);
            }
            return `${targetHtml} = ${parts.join(' · ')}`;
        };

        const buildFormulaLatex = () => {
            const parts = ['C'];
            for (const item of entries) {
                if (item.exponent.isZero()) continue;
                if (item.exponent.isOne()) parts.push(item.latex);
                else parts.push(`${item.latex}^{${item.exponent.toLatex()}}`);
            }
            return `${targetLatex} = ${parts.join(' \\cdot ')}`;
        };

        return {
            possible: true,
            unique: freeCols.length === 0,
            freeCount: freeCols.length,
            freeVars: freeCols.map(c => basisQuantities[c]),
            target: targetQuantity,
            entries,
            formulaHtml: buildFormulaHtml(),
            formulaLatex: buildFormulaLatex()
        };
    }
}

class SimilarityEngine {
    static fmtNum(x) {
        const abs = Math.abs(x);
        if (abs === 0) return '0';
        if (abs >= 1e-3 && abs < 1e4) return Number(x.toPrecision(4)).toString();
        return x.toExponential(3);
    }

    static solveScaling({ criterion, lambda_L, lambda_rho = 1, lambda_g = 1, lambda_mu = 1, lang: explicitLang }) {
        const lang = getActiveLang(explicitLang);
        const isEn = lang === 'en';
        const t = (es, en) => (isEn ? en : es);

        const L = parseFloat(lambda_L);
        const rho = parseFloat(lambda_rho);
        const g = parseFloat(lambda_g);
        const mu = parseFloat(lambda_mu);

        if (!Number.isFinite(L) || L <= 0) throw new Error(t('La escala geométrica λ_L debe ser un número positivo.', 'Geometric scale λ_L must be a positive number.'));
        if (!Number.isFinite(rho) || rho <= 0) throw new Error(t('La razón de densidades λ_ρ debe ser positiva.', 'Density ratio λ_ρ must be positive.'));
        if (!Number.isFinite(g) || g <= 0) throw new Error(t('La razón de gravedades λ_g debe ser positiva.', 'Gravity ratio λ_g must be positive.'));
        if (!Number.isFinite(mu) || mu <= 0) throw new Error(t('La razón de viscosidades λ_μ debe ser positiva.', 'Viscosity ratio λ_μ must be positive.'));

        const res = {
            criterion,
            criterionLabel: '',
            lambda_L: L,
            lambda_rho: rho,
            lambda_g: g,
            lambda_mu: mu,
            scales: {},
            rows: [],
            conflict: null
        };

        const givenTag = t('dato', 'given');

        if (criterion === 'froude') {
            res.criterionLabel = t('Similitud de Froude (Fr_m = Fr_p)', 'Froude similarity (Fr_m = Fr_p)');
            const v = Math.sqrt(g * L);
            const tScale = L / v;
            const a = g;
            const Q = (L ** 2) * v;
            const F = rho * g * (L ** 3);
            const p = rho * g * L;
            const P = F * v;

            res.scales = { lambda_v: v, lambda_t: tScale, lambda_a: a, lambda_Q: Q, lambda_F: F, lambda_p: p, lambda_P: P };
            res.rows = [
                { magnitude: t('Longitud', 'Length'), symbolHtml: 'λ<sub>L</sub>', formulaHtml: `L<sub>m</sub> / L<sub>p</sub> (${givenTag})`, value: L },
                { magnitude: t('Velocidad', 'Velocity'), symbolHtml: 'λ<sub>v</sub>', formulaHtml: '√(λ<sub>g</sub> · λ<sub>L</sub>)', value: v },
                { magnitude: t('Tiempo', 'Time'), symbolHtml: 'λ<sub>t</sub>', formulaHtml: '√(λ<sub>L</sub> / λ<sub>g</sub>)', value: tScale },
                { magnitude: t('Aceleración', 'Acceleration'), symbolHtml: 'λ<sub>a</sub>', formulaHtml: 'λ<sub>g</sub>', value: a },
                { magnitude: t('Caudal volumétrico', 'Volumetric flow rate'), symbolHtml: 'λ<sub>Q</sub>', formulaHtml: 'λ<sub>L</sub><sup>5/2</sup> · λ<sub>g</sub><sup>1/2</sup>', value: Q },
                { magnitude: t('Fuerza', 'Force'), symbolHtml: 'λ<sub>F</sub>', formulaHtml: 'λ<sub>ρ</sub> · λ<sub>g</sub> · λ<sub>L</sub><sup>3</sup>', value: F },
                { magnitude: t('Presión', 'Pressure'), symbolHtml: 'λ<sub>p</sub>', formulaHtml: 'λ<sub>ρ</sub> · λ<sub>g</sub> · λ<sub>L</sub>', value: p },
                { magnitude: t('Potencia', 'Power'), symbolHtml: 'λ<sub>P</sub>', formulaHtml: 'λ<sub>ρ</sub> · λ<sub>g</sub><sup>3/2</sup> · λ<sub>L</sub><sup>7/2</sup>', value: P }
            ];

            const Re_ratio = (rho * v * L) / mu;
            if (Math.abs(Re_ratio - 1.0) > 0.001) {
                const reqNu = Math.pow(L, 1.5) * Math.sqrt(g);
                res.conflict = {
                    type: t('Conflicto de similitud Froude–Reynolds', 'Froude–Reynolds similarity conflict'),
                    ratioLabel: 'Re_m / Re_p',
                    ratio: Re_ratio,
                    explanation: t(
                        `Con λ_v = ${SimilarityEngine.fmtNum(v)}, la relación resultante de números de Reynolds es Re_m / Re_p = ${SimilarityEngine.fmtNum(Re_ratio)} ≠ 1. Igualar ambos criterios simultáneamente exigiría un fluido de ensayo con razón de viscosidad cinemática λ_ν = λ_L^(3/2) · λ_g^(1/2) = ${SimilarityEngine.fmtNum(reqNu)}. En hidrodinámica naval se aplica la hipótesis de descomposición de Froude (C_T = C_F(Re) + C_W(Fr)).`,
                        `With λ_v = ${SimilarityEngine.fmtNum(v)}, the resulting Reynolds-number ratio is Re_m / Re_p = ${SimilarityEngine.fmtNum(Re_ratio)} ≠ 1. Matching both criteria simultaneously would require a test fluid with kinematic viscosity ratio λ_ν = λ_L^(3/2) · λ_g^(1/2) = ${SimilarityEngine.fmtNum(reqNu)}. Naval hydrodynamics handles this via Froude's decomposition (C_T = C_F(Re) + C_W(Fr)).`
                    )
                };
            }
        } else if (criterion === 'reynolds') {
            res.criterionLabel = t('Similitud de Reynolds (Re_m = Re_p)', 'Reynolds similarity (Re_m = Re_p)');
            const v = (mu / rho) / L;
            const tScale = L / v;
            const a = v / tScale;
            const Q = (L ** 2) * v;
            const F = rho * (v ** 2) * (L ** 2);
            const p = rho * (v ** 2);
            const P = F * v;

            res.scales = { lambda_v: v, lambda_t: tScale, lambda_a: a, lambda_Q: Q, lambda_F: F, lambda_p: p, lambda_P: P };
            res.rows = [
                { magnitude: t('Longitud', 'Length'), symbolHtml: 'λ<sub>L</sub>', formulaHtml: `L<sub>m</sub> / L<sub>p</sub> (${givenTag})`, value: L },
                { magnitude: t('Velocidad', 'Velocity'), symbolHtml: 'λ<sub>v</sub>', formulaHtml: '(λ<sub>μ</sub> / λ<sub>ρ</sub>) · λ<sub>L</sub><sup>−1</sup>', value: v },
                { magnitude: t('Tiempo', 'Time'), symbolHtml: 'λ<sub>t</sub>', formulaHtml: '(λ<sub>ρ</sub> / λ<sub>μ</sub>) · λ<sub>L</sub><sup>2</sup>', value: tScale },
                { magnitude: t('Aceleración', 'Acceleration'), symbolHtml: 'λ<sub>a</sub>', formulaHtml: '(λ<sub>μ</sub> / λ<sub>ρ</sub>)<sup>2</sup> · λ<sub>L</sub><sup>−3</sup>', value: a },
                { magnitude: t('Caudal volumétrico', 'Volumetric flow rate'), symbolHtml: 'λ<sub>Q</sub>', formulaHtml: '(λ<sub>μ</sub> / λ<sub>ρ</sub>) · λ<sub>L</sub>', value: Q },
                { magnitude: t('Fuerza', 'Force'), symbolHtml: 'λ<sub>F</sub>', formulaHtml: 'λ<sub>μ</sub><sup>2</sup> / λ<sub>ρ</sub>', value: F },
                { magnitude: t('Presión', 'Pressure'), symbolHtml: 'λ<sub>p</sub>', formulaHtml: '(λ<sub>μ</sub><sup>2</sup> / λ<sub>ρ</sub>) · λ<sub>L</sub><sup>−2</sup>', value: p },
                { magnitude: t('Potencia', 'Power'), symbolHtml: 'λ<sub>P</sub>', formulaHtml: '(λ<sub>μ</sub><sup>3</sup> / λ<sub>ρ</sub><sup>2</sup>) · λ<sub>L</sub><sup>−1</sup>', value: P }
            ];

            const Fr_ratio = v / Math.sqrt(g * L);
            if (Math.abs(Fr_ratio - 1.0) > 0.001) {
                res.conflict = {
                    type: t('Conflicto de similitud Reynolds–Froude', 'Reynolds–Froude similarity conflict'),
                    ratioLabel: 'Fr_m / Fr_p',
                    ratio: Fr_ratio,
                    explanation: t(
                        `Mantener Re constante exige λ_v = ${SimilarityEngine.fmtNum(v)}, lo que distorsiona el número de Froude a Fr_m / Fr_p = ${SimilarityEngine.fmtNum(Fr_ratio)} ≠ 1. Esto invalida la similitud gravitatoria si existe superficie libre; en flujos completamente sumergidos o internos sin cavitación, la gravedad no gobierna el campo dinámico.`,
                        `Keeping Re constant requires λ_v = ${SimilarityEngine.fmtNum(v)}, distorting the Froude number to Fr_m / Fr_p = ${SimilarityEngine.fmtNum(Fr_ratio)} ≠ 1. This breaks gravitational similarity if a free surface is present; in fully submerged or internal flows without cavitation, gravity does not govern the dynamic field.`
                    )
                };
            }
        } else if (criterion === 'mach') {
            res.criterionLabel = t(
                'Similitud de Mach (Ma_m = Ma_p, igual velocidad del sonido λ_c = 1)',
                'Mach similarity (Ma_m = Ma_p, equal speed of sound λ_c = 1)'
            );
            const v = 1.0;
            const tScale = L / v;
            const a = 1.0 / L;
            const Q = (L ** 2) * v;
            const F = rho * (v ** 2) * (L ** 2);
            const p = rho * (v ** 2);
            const P = F * v;

            res.scales = { lambda_v: v, lambda_t: tScale, lambda_a: a, lambda_Q: Q, lambda_F: F, lambda_p: p, lambda_P: P };
            res.rows = [
                { magnitude: t('Longitud', 'Length'), symbolHtml: 'λ<sub>L</sub>', formulaHtml: `L<sub>m</sub> / L<sub>p</sub> (${givenTag})`, value: L },
                { magnitude: t('Velocidad', 'Velocity'), symbolHtml: 'λ<sub>v</sub>', formulaHtml: 'λ<sub>c</sub> = 1', value: v },
                { magnitude: t('Tiempo', 'Time'), symbolHtml: 'λ<sub>t</sub>', formulaHtml: 'λ<sub>L</sub>', value: tScale },
                { magnitude: t('Aceleración', 'Acceleration'), symbolHtml: 'λ<sub>a</sub>', formulaHtml: 'λ<sub>L</sub><sup>−1</sup>', value: a },
                { magnitude: t('Caudal volumétrico', 'Volumetric flow rate'), symbolHtml: 'λ<sub>Q</sub>', formulaHtml: 'λ<sub>L</sub><sup>2</sup>', value: Q },
                { magnitude: t('Fuerza', 'Force'), symbolHtml: 'λ<sub>F</sub>', formulaHtml: 'λ<sub>ρ</sub> · λ<sub>L</sub><sup>2</sup>', value: F },
                { magnitude: t('Presión', 'Pressure'), symbolHtml: 'λ<sub>p</sub>', formulaHtml: 'λ<sub>ρ</sub>', value: p },
                { magnitude: t('Potencia', 'Power'), symbolHtml: 'λ<sub>P</sub>', formulaHtml: 'λ<sub>ρ</sub> · λ<sub>L</sub><sup>2</sup>', value: P }
            ];

            const Re_ratio = (rho * v * L) / mu;
            if (Math.abs(Re_ratio - 1.0) > 0.001) {
                res.conflict = {
                    type: t('Conflicto de similitud Mach–Reynolds', 'Mach–Reynolds similarity conflict'),
                    ratioLabel: 'Re_m / Re_p',
                    ratio: Re_ratio,
                    explanation: t(
                        `Con λ_v = 1, la razón de Reynolds resulta Re_m / Re_p = ${SimilarityEngine.fmtNum(Re_ratio)} ≠ 1. En túneles aerodinámicos transónicos/supersónicos se compensa elevando la densidad del gas (túneles presurizados) o reduciendo la temperatura y viscosidad (túneles criogénicos, λ_ρ / λ_μ = 1 / λ_L).`,
                        `With λ_v = 1, the Reynolds ratio becomes Re_m / Re_p = ${SimilarityEngine.fmtNum(Re_ratio)} ≠ 1. Transonic/supersonic wind tunnels compensate by increasing gas density (pressurized tunnels) or lowering temperature and viscosity (cryogenic tunnels, λ_ρ / λ_μ = 1 / λ_L).`
                    )
                };
            }
        } else {
            throw new Error(t(`Criterio de similitud desconocido: '${criterion}'.`, `Unknown similarity criterion: '${criterion}'.`));
        }

        return res;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Rational,
        Dimension,
        CatalogMatcher,
        DimensionalMatrix,
        EquationParser,
        PowerLawSolver,
        SimilarityEngine
    };
}
