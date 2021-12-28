"""Interfaz de línea de comandos de dimensional (ES / EN).

Command-line interface for dimensional (ES / EN).
"""

import typer
from rich.console import Console
from rich.table import Table
from typing import Optional

from dimensional.core.quantities import Quantity
from dimensional.core.dimensions import Dimension
from dimensional.pi.builder import build_pi_groups
from dimensional.equations.checker import check_equation, solve_unknown_dimension
from dimensional.equations.power_law import solve_power_law
from dimensional.pi.matrix import DimensionalMatrix
from dimensional.catalog.quantities import quantity_registry
from dimensional.catalog.matcher import match_group
from dimensional.similarity.solver import SimilaritySolver

app = typer.Typer(
    help="dimensional: Motor computacional para análisis dimensional y leyes de escala. / Computational engine for dimensional analysis and scaling."
)
console = Console()
_LANG = "es"


def _t(es: str, en: str) -> str:
    return en if _LANG == "en" else es


@app.callback()
def main_callback(
    lang: str = typer.Option(
        "es",
        "--lang",
        help="Idioma de salida (es|en). / Output language (es|en).",
    )
) -> None:
    """dimensional: Motor computacional para análisis dimensional y leyes de escala. / Computational engine for dimensional analysis and scaling."""
    global _LANG
    _LANG = "en" if lang.lower().startswith("en") else "es"


def get_context() -> dict:
    return {name: q.dimension for name, q in quantity_registry.quantities.items()}


@app.command()
def check(equation: str):
    """Verificar la homogeneidad dimensional de una ecuación. / Check dimensional homogeneity of an equation."""
    try:
        if "=" not in equation:
            msg = _t("Error: La ecuación debe contener '='", "Error: Equation must contain '='")
            console.print(f"[red]{msg}[/red]")
            raise typer.Exit(1)
        left_str, right_str = equation.split("=", 1)
        is_consistent, left_dim, right_dim = check_equation(left_str, right_str, get_context())

        console.print(f"{_t('IZQ:', 'LEFT: ')}  [blue]{left_dim}[/blue]")
        console.print(f"{_t('DER:', 'RIGHT:')} [blue]{right_dim}[/blue]")
        console.print()
        if is_consistent:
            console.print(
                f"[green]{_t('dimensionalmente consistente', 'dimensionally consistent')}[/green]"
            )
        else:
            console.print(
                f"[red]{_t('dimensionalmente inconsistente', 'dimensionally inconsistent')}[/red]"
            )
    except typer.Exit:
        raise
    except Exception as e:
        console.print(f"[red]Error: {e}[/red]")


@app.command()
def pi(variables: list[str]):
    """Calcular grupos Π independientes para una lista de variables. / Calculate independent Pi groups for a list of variables."""
    quants = []
    for v in variables:
        if v not in quantity_registry.quantities:
            msg = _t(f"Error: Variable desconocida '{v}'", f"Error: Unknown variable '{v}'")
            console.print(f"[red]{msg}[/red]")
            raise typer.Exit(1)
        quants.append(quantity_registry.quantities[v])

    matrix = DimensionalMatrix(quants)
    groups = build_pi_groups(quants)

    console.print(f"{_t('variables', 'variables')}: {matrix.num_variables}")
    console.print(f"{_t('rango', 'rank')}: {matrix.rank}")
    console.print(f"{_t('grupos Pi independientes', 'independent Pi groups')}: {matrix.num_groups}")
    console.print()

    for i, g in enumerate(groups, 1):
        console.print(f"Pi_{i} = [green]{g}[/green]")


@app.command()
def solve_dimension(unknown: str, equation: str):
    """Despejar la dimensión requerida de una variable incógnita. / Solve for the required dimension of an unknown variable."""
    try:
        dim = solve_unknown_dimension(equation, unknown, get_context())
        console.print(f"[{unknown}] = [blue]{dim}[/blue]")
    except Exception as e:
        console.print(f"[red]Error: {e}[/red]")


@app.command()
def synthesize(target: str, variables: list[str]):
    """Sintetizar una ley de potencia para una variable objetivo a partir de variables base. / Synthesize a power law relation for a target variable using basis variables."""
    try:
        if target not in quantity_registry.quantities:
            msg = _t(f"Error: Variable objetivo desconocida '{target}'", f"Error: Unknown target variable '{target}'")
            console.print(f"[red]{msg}[/red]")
            raise typer.Exit(1)

        target_q = quantity_registry.quantities[target]
        var_qs = []
        for v in variables:
            if v not in quantity_registry.quantities:
                msg = _t(f"Error: Variable desconocida '{v}'", f"Error: Unknown variable '{v}'")
                console.print(f"[red]{msg}[/red]")
                raise typer.Exit(1)
            var_qs.append(quantity_registry.quantities[v])

        sols = solve_power_law(target_q, var_qs)
        if not sols:
            console.print(
                f"[red]{_t('No existe combinación dimensional posible.', 'No dimensional combination possible.')}[/red]"
            )
            return

        console.print(
            _t(
                f"Se encontraron {len(sols)} combinaciones base:",
                f"Found {len(sols)} basis combinations:",
            )
        )
        for sol in sols:
            parts = []
            for var, exp in sol.items():
                if exp == 1:
                    parts.append(var)
                else:
                    parts.append(f"{var}^{exp}")
            console.print(f"[green]{target} ∝ {' * '.join(parts)}[/green]")

    except typer.Exit:
        raise
    except Exception as e:
        console.print(f"[red]Error: {e}[/red]")


@app.command()
def recognize(expression: str):
    """Identificar algebraicamente un grupo adimensional del catálogo. / Identify a dimensionless group algebraically."""
    matches = match_group(expression)
    if matches:
        for m in matches:
            name = (m.name_en or m.name) if _LANG == "en" else m.name
            domain = (m.domain_en or m.domain) if _LANG == "en" else m.domain
            interp = (m.interpretation_en or m.interpretation) if _LANG == "en" else m.interpretation
            console.print(
                f"{_t('Equivalente a:', 'Equivalent to:')} [bold green]{name}[/bold green] ({', '.join(m.aliases)})"
            )
            console.print(f"{_t('Dominio:', 'Domain:')} {domain}")
            console.print(f"{_t('Interpretación:', 'Interpretation:')} {interp}")
    else:
        console.print(
            f"[yellow]{_t('No se encontró un grupo adimensional equivalente en el catálogo.', 'No matching dimensionless group found in the catalog.')}[/yellow]"
        )


@app.command()
def scale(known_scales: list[str], criterion: str):
    """
    Resolver factores de escala por semejanza física (formato var=val, p. ej. L=0.04 rho=1, criterio como 'Reynolds'). /
    Solve similarity scales (format known scales as var=val, e.g. L=0.04 rho=1; criterion should be a known group like 'Reynolds').
    """
    from dimensional.catalog.registry import registry

    try:
        scales_dict = {}
        for ks in known_scales:
            k, v = ks.split("=")
            scales_dict[k] = float(v)

        match = None
        crit_l = criterion.lower()
        for n in registry.dimensionless_numbers.values():
            if (
                crit_l == n.id.lower()
                or crit_l in [a.lower() for a in n.aliases]
                or crit_l in n.name.lower()
                or (n.name_en and crit_l in n.name_en.lower())
            ):
                match = n
                break

        if not match:
            msg = _t(f"Error: Criterio desconocido '{criterion}'", f"Error: Unknown criterion '{criterion}'")
            console.print(f"[red]{msg}[/red]")
            return

        from dimensional.catalog.matcher import extract_exponents

        group_exp = extract_exponents(match.definition)

        solver = SimilaritySolver([group_exp])
        result = solver.solve_scales(scales_dict)

        crit_name = (match.name_en or match.name) if _LANG == "en" else match.name
        console.print(f"{_t('Criterio de semejanza:', 'Similarity Criterion:')} [bold]{crit_name}[/bold]")
        console.print(_t("Factores de escala (modelo / prototipo):", "Scale Ratios (model / prototype):"))
        for var, val in result.items():
            if val is not None:
                console.print(f"  lambda_{var} = [green]{val:.4g}[/green]")
            else:
                console.print(
                    f"  lambda_{var} = [yellow]{_t('Indeterminado (variable libre)', 'Undetermined (free variable)')}[/yellow]"
                )

    except Exception as e:
        console.print(f"[red]Error: {e}[/red]")


@app.command()
def explain(expression: str):
    """Explicar la composición dimensional de una expresión. / Explain the dimensional composition of an expression."""
    from dimensional.core.expressions import evaluate_dimension

    try:
        dim = evaluate_dimension(expression, get_context())
        console.print(f"{_t('Expresión:', 'Expression:')} {expression}")
        console.print(f"{_t('Dimensión:', 'Dimension: ')} [bold blue]{dim}[/bold blue]")

        matches = []
        for q in quantity_registry.quantities.values():
            if q.dimension == dim:
                if q.name not in [m.name for m in matches]:
                    matches.append(q)

        if matches:
            console.print(f"\n{_t('Magnitudes compatibles:', 'Compatible quantities:')}")
            for m in matches:
                desc = (m.description_en or m.description) if _LANG == "en" else m.description
                console.print(f"  - [green]{m.name}[/green]: {desc}")
        else:
            console.print(
                f"\n[yellow]{_t('Ninguna magnitud conocida coincide exactamente con esta dimensión.', 'No known quantity matches this dimension exactly.')}[/yellow]"
            )

    except Exception as e:
        console.print(f"[red]Error: {e}[/red]")


@app.command()
def demo():
    """Ejecutar una demostración interactiva de dimensional. / Run a showcase demo of dimensional."""
    import time

    console.print(
        f"[bold cyan]{_t('=== DEMOSTRACIÓN DE DIMENSIONAL ===', '=== DIMENSIONAL SHOWCASE ===')}[/bold cyan]"
    )

    console.print(f"\n[bold]{_t('1. Verificación de ecuación', '1. Equation Check')}[/bold]")
    console.print("> dimensional check 'F = m*a'")
    check("F = m*a")
    time.sleep(1)

    console.print(f"\n[bold]{_t('2. Explicación dimensional', '2. Dimensional Explain')}[/bold]")
    console.print("> dimensional explain 'rho * v^2 / 2'")
    explain("rho * v^2 / 2")
    time.sleep(1)

    console.print(
        f"\n[bold]{_t('3. Teorema Π de Buckingham (caso arrastre)', '3. Buckingham Pi (Drag case)')}[/bold]"
    )
    console.print("> dimensional pi rho v L mu F")
    pi(["rho", "v", "L", "mu", "F"])
    time.sleep(1)

    console.print(f"\n[bold]{_t('4. Reconocimiento de grupo', '4. Recognize Group')}[/bold]")
    console.print("> dimensional recognize 'rho*v*L/mu'")
    recognize("rho*v*L/mu")
    time.sleep(1)

    console.print(f"\n[bold]{_t('5. Escalas de semejanza', '5. Similarity Scaling')}[/bold]")
    console.print("> dimensional scale L=0.04 rho=1 g=1 Froude")
    scale(["L=0.04", "rho=1", "g=1"], "Froude")


if __name__ == "__main__":
    app()
