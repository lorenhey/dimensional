# dimensional

[Español](#español) · [English](#english)

---

## Español

Herramienta en Python (biblioteca y CLI) para análisis dimensional, verificación de ecuaciones, obtención de grupos adimensionales por teorema de Buckingham Π y cálculo de escalas de semejanza entre modelo y prototipo.

Trabaja con exponentes racionales exactos (`sympy.Rational`) sobre las dimensiones base del SI (M, L, T, Θ, I, N, J) e incluye un catálogo YAML de magnitudes físicas y números adimensionales frecuentes, además de una interfaz web estática sin dependencias externas.

### Instalación

Requiere Python 3.12+ y [`uv`](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/lorenhey/dimensional.git
cd dimensional
uv sync
```

### Uso por línea de comandos

```bash
# Verificar consistencia dimensional de una ecuación
uv run dimensional check "F = m*a"

# Obtener la dimensión de una expresión
uv run dimensional explain "rho * v^2 / 2"

# Despejar la dimensión de una incógnita
uv run dimensional solve-dimension k "F = k*x"

# Calcular grupos adimensionales independientes (Buckingham Pi)
uv run dimensional pi rho v L F mu

# Identificar un grupo adimensional del catálogo
uv run dimensional recognize "rho * v * L / mu"

# Resolver exponentes de una ley de potencia
uv run dimensional synthesize time length g

# Calcular factores de escala (modelo / prototipo)
uv run dimensional scale L=0.04 rho=1 g=1 Froude

# Cambiar el idioma de salida a inglés (español por defecto)
uv run dimensional --lang en check "F = m*a"
```

Interfaz local opcional en Streamlit:

```bash
uv run streamlit run src/dimensional/gui/app.py
```

### Uso desde Python

```python
from dimensional.core.dimensions import Dimension
from dimensional.core.quantities import Quantity
from dimensional.pi.builder import build_pi_groups

rho = Quantity("rho", Dimension({"M": 1, "L": -3}))
v = Quantity("v", Dimension({"L": 1, "T": -1}))
L = Quantity("L", Dimension({"L": 1}))
mu = Quantity("mu", Dimension({"M": 1, "L": -1, "T": -1}))
F = Quantity("F", Dimension({"M": 1, "L": 1, "T": -2}))

for i, group in enumerate(build_pi_groups([rho, v, L, F, mu]), 1):
    print(f"Pi_{i} = {group}")
```

### Estructura

- `src/dimensional/core/`: dimensiones, magnitudes y evaluación de expresiones.
- `src/dimensional/pi/`: matriz dimensional, espacio nulo y canonicalización de grupos Π.
- `src/dimensional/equations/`: verificación de ecuaciones, leyes de potencia y adimensionalización.
- `src/dimensional/similarity/`: resolución de escalas y detección de conflictos.
- `src/dimensional/catalog/`: catálogo YAML de magnitudes y números adimensionales.
- `src/dimensional/cli/` y `src/dimensional/gui/`: CLI y vista local en Streamlit.
- `index.html`, `css/` y `js/`: interfaz web estática bilingüe (ES / EN) con aritmética racional exacta sobre ℚ.
- `examples/` y `tests/`: casos de ejemplo y pruebas unitarias.

### Tests

```bash
uv run pytest
```

### Licencia

El contenido original de este repositorio está dedicado al dominio público bajo [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) (ver [`LICENSE`](LICENSE)). Las dependencias externas instaladas por gestor de paquetes conservan sus licencias originales.

---

## English

Python tool (library and CLI) for dimensional analysis, equation verification, dimensionless group generation via the Buckingham Π theorem, and model-to-prototype similarity scaling.

It operates with exact rational exponents (`sympy.Rational`) over the seven SI base dimensions (M, L, T, Θ, I, N, J) and bundles a YAML catalog of physical quantities and common dimensionless numbers, along with a zero-dependency static web interface.

### Installation

Requires Python 3.12+ and [`uv`](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/lorenhey/dimensional.git
cd dimensional
uv sync
```

### Command-line usage

```bash
# Check dimensional homogeneity of an equation
uv run dimensional check "F = m*a"

# Inspect the dimension of an expression
uv run dimensional explain "rho * v^2 / 2"

# Solve for the required dimension of an unknown variable
uv run dimensional solve-dimension k "F = k*x"

# Compute independent dimensionless groups (Buckingham Pi)
uv run dimensional pi rho v L F mu

# Match a dimensionless group against the catalog
uv run dimensional recognize "rho * v * L / mu"

# Solve power-law exponents
uv run dimensional synthesize time length g

# Compute model / prototype scale factors
uv run dimensional scale L=0.04 rho=1 g=1 Froude

# Switch CLI output language to English (Spanish by default)
uv run dimensional --lang en check "F = m*a"
```

Optional local Streamlit interface:

```bash
uv run streamlit run src/dimensional/gui/app.py
```

### Python usage

```python
from dimensional.core.dimensions import Dimension
from dimensional.core.quantities import Quantity
from dimensional.pi.builder import build_pi_groups

rho = Quantity("rho", Dimension({"M": 1, "L": -3}))
v = Quantity("v", Dimension({"L": 1, "T": -1}))
L = Quantity("L", Dimension({"L": 1}))
mu = Quantity("mu", Dimension({"M": 1, "L": -1, "T": -1}))
F = Quantity("F", Dimension({"M": 1, "L": 1, "T": -2}))

for i, group in enumerate(build_pi_groups([rho, v, L, F, mu]), 1):
    print(f"Pi_{i} = {group}")
```

### Structure

- `src/dimensional/core/`: dimensions, quantities, and expression evaluation.
- `src/dimensional/pi/`: dimensional matrix, nullspace, and Π-group canonicalization.
- `src/dimensional/equations/`: equation checking, power laws, and nondimensionalization.
- `src/dimensional/similarity/`: scale-ratio solver and similarity conflict detection.
- `src/dimensional/catalog/`: YAML catalog of physical quantities and dimensionless numbers.
- `src/dimensional/cli/` and `src/dimensional/gui/`: CLI and local Streamlit view.
- `index.html`, `css/`, and `js/`: static bilingual (ES / EN) web interface using exact rational arithmetic over ℚ.
- `examples/` and `tests/`: example cases and unit tests.

### Tests

```bash
uv run pytest
```

### License

Original content in this repository is dedicated to the public domain under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) (see [`LICENSE`](LICENSE)). External dependencies installed via package managers retain their original licenses.
