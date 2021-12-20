# dimensional

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Web-black?style=flat-square)](https://lorenhey.github.io/dimensional/)
[![Version](https://img.shields.io/badge/version-2.2.0-black?style=flat-square)](https://github.com/lorenhey/dimensional)
[![Python](https://img.shields.io/badge/python-%3E%3D3.12-black?style=flat-square)](https://www.python.org/)
[![License: CC0-1.0](https://img.shields.io/badge/License-CC0%201.0-black?style=flat-square)](https://creativecommons.org/publicdomain/zero/1.0/)

Motor computacional para análisis dimensional exacto sobre ℚ, teorema Π de Vaschy–Buckingham, verificación de homogeneidad de Fourier, síntesis de leyes de potencia y similitud física.

Versión web estática (sin backend ni dependencias CDN):
[https://lorenhey.github.io/dimensional/](https://lorenhey.github.io/dimensional/)

---

## Alcance técnico

- **Aplicación web estática autocontenida**: HTML, CSS y JavaScript escritos a mano, sin frameworks ni CDNs externos. Incluye selector de tema **Sistema / Claro / Oscuro** (blanco y negro clásicos, con `Sistema` por defecto) y funciona completamente offline.
- **Álgebra dimensional exacta sobre ℚ**: representación de magnitudes como vectores racionales sobre las siete dimensiones fundamentales del Sistema Internacional (M, L, T, Θ, I, N, J), usando `BigInt` en JavaScript y `sympy.Rational` en Python.
- **Teorema Π de Buckingham y espacio nulo**: construye la matriz dimensional `D ∈ ℚ^(m×n)`, ejecuta eliminación exacta de Gauss-Jordan (con derivación paso a paso), calcula rango `r` y extrae una base entera irreducible de `ker(D)` con `k = n − r` grupos adimensionales independientes.
- **Reconocimiento algebraico de grupos**: identifica grupos adimensionales y sus inversos o potencias (por ejemplo `Re`, `Re⁻¹`, `Fr⁻²`, `C_d`, `Eu`, `Nu`, `Pe`, `We`) comparando proporcionalidad racional de exponentes no nulos, no cadenas de texto.
- **Verificador de homogeneidad y evaluador de expresiones**: valida ecuaciones según el principio de Fourier (mostrando la dimensión del factor faltante ante inconsistencias) y evalúa expresiones sueltas (incluyendo `sqrt(...)` y exponentes racionales como `^(1/2)`).
- **Similitud física y leyes de escala**: calcula relaciones modelo/prototipo (`λ_L, λ_v, λ_t, λ_a, λ_Q, λ_F, λ_p, λ_P`) para criterios de Froude, Reynolds y Mach, diagnosticando conflictos de semejanza (Froude–Reynolds, Reynolds–Froude y Mach–Reynolds).
- **Síntesis de leyes de potencia**: resuelve exponentes racionales exactos de `Y = C · X₁^(a₁) · …`, reportando inconsistencias, grados de libertad y la indeterminación de la constante adimensional `C`.
- **Catálogo de números adimensionales**: biblioteca de referencia con definición, balance físico, interpretación, límites asintóticos y referencia bibliográfica.

---

## Instalación y uso local (Python)

El paquete Python utiliza [`uv`](https://docs.astral.sh/uv/):

```bash
git clone https://github.com/lorenhey/dimensional.git
cd dimensional
uv sync
```

### Ejemplos de CLI

#### 1. Verificar homogeneidad de una ecuación

```bash
uv run dimensional check "F = m*a"
```

```text
LEFT:  M L T^-2
RIGHT: M L T^-2

dimensionally consistent
```

#### 2. Calcular grupos adimensionales Π (arrastre en esfera)

```bash
uv run dimensional pi rho v L F mu
```

```text
variables: 5
rank: 3
independent Pi groups: 2

Pi_1 = rho * v^2 * L^2 / F
Pi_2 = rho * v * L / mu
```

#### 3. Explicar la dimensión de una expresión

```bash
uv run dimensional explain "rho * v^2 / 2"
```

```text
Expression: rho * v^2 / 2
Dimension:  M L^-1 T^-2

Compatible quantities:
  - pressure: Fuerza aplicada perpendicularmente a la superficie por unidad de área.
```

#### 4. Resolver leyes de escala y conflictos

```bash
uv run dimensional scale L=0.04 rho=1 g=1 Froude
```

```text
Similarity Criterion: Número de Froude
Scale Ratios (model / prototype):
  lambda_L = 0.04
  lambda_v = 0.2000
  lambda_t = 0.2000
  lambda_Q = 0.00032
  lambda_F = 0.000064
```

#### 5. Interfaz local opcional en Streamlit

```bash
uv run streamlit run src/dimensional/gui/app.py
```

---

## API de Python

```python
from dimensional.core.dimensions import Dimension
from dimensional.core.quantities import Quantity
from dimensional.pi.builder import build_pi_groups

F = Quantity("F", Dimension({"M": 1, "L": 1, "T": -2}))
rho = Quantity("rho", Dimension({"M": 1, "L": -3}))
v = Quantity("v", Dimension({"L": 1, "T": -1}))
L = Quantity("L", Dimension({"L": 1}))
mu = Quantity("mu", Dimension({"M": 1, "L": -1, "T": -1}))

groups = build_pi_groups([rho, v, L, F, mu])
for i, g in enumerate(groups, 1):
    print(f"Pi_{i} = {g}")
```

---

## Pruebas

```bash
uv run pytest
```

---

## Licencia y dominio público

- **Obra original de este repositorio** (código Python en `src/`, pruebas en `tests/`, ejemplos en `examples/`, interfaz web estática en `index.html`, `css/`, `js/` y documentación): dedicada al **Dominio Público — [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)**. Consultá el texto legal íntegro en [`LICENSE`](LICENSE).
- **Activos de terceros en la web estática**: ninguno. La web no carga librerías, fuentes ni íconos desde CDNs externos.
- **Dependencias externas del paquete Python**: las bibliotecas instaladas mediante gestores de paquetes (`pint`, `pydantic`, `pyyaml`, `rich`, `streamlit`, `sympy`, `typer`, y en desarrollo `pytest`, `pytest-cov`) no forman parte del repositorio y conservan sus licencias originales.
