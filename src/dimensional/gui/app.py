"""Interfaz local en Streamlit para dimensional (ES / EN).

Local Streamlit interface for dimensional (ES / EN).
"""

import streamlit as st
import sympy as sp
from dimensional.core.dimensions import Dimension
from dimensional.core.quantities import Quantity
from dimensional.pi.builder import build_pi_groups
from dimensional.catalog.quantities import quantity_registry
from dimensional.catalog.registry import registry
from dimensional.catalog.matcher import match_group
from dimensional.similarity.solver import SimilaritySolver

st.set_page_config(
    page_title="dimensional — Análisis dimensional / Dimensional analysis",
    layout="wide",
)

lang = st.sidebar.radio("Idioma / Language", ["ES", "EN"], horizontal=True, index=0)
is_en = lang == "EN"


def _t(es: str, en: str) -> str:
    return en if is_en else es


st.title(
    _t(
        "dimensional: Análisis dimensional y semejanza física",
        "dimensional: Physical Similarity & Scaling",
    )
)

tab1, tab2, tab3, tab4 = st.tabs(
    [
        _t("Teorema Π de Buckingham", "Buckingham Pi"),
        _t("Verificador de ecuaciones", "Equation Checker"),
        _t("Semejanza y escalas", "Scaling & Similarity"),
        _t("Explorador del catálogo", "Catalog Explorer"),
    ]
)


def get_context():
    return {name: q.dimension for name, q in quantity_registry.quantities.items()}


with tab1:
    st.header(_t("Teorema Π de Buckingham", "Buckingham Pi Theorem"))
    st.write(
        _t(
            "Seleccione las variables para formar grupos adimensionales:",
            "Select variables to form dimensionless groups:",
        )
    )

    selected_vars = st.multiselect(
        _t("Variables", "Variables"),
        options=sorted(list(set(q.name for q in quantity_registry.quantities.values()))),
        default=["density", "velocity", "length", "dynamic_viscosity", "force"],
    )

    if selected_vars:
        quants = [quantity_registry.quantities[v] for v in selected_vars]
        groups = build_pi_groups(quants)

        st.subheader(_t("Resultados", "Results"))
        st.write(f"{_t('Cantidad de variables', 'Number of variables')}: {len(quants)}")
        st.write(f"{_t('Cantidad de grupos independientes', 'Number of independent groups')}: {len(groups)}")

        for i, g in enumerate(groups, 1):
            expr_str = str(g.as_expression())
            st.latex(rf"\Pi_{i} = " + sp.latex(sp.sympify(expr_str)))
            matches = match_group(expr_str)
            if matches:
                match_name = (matches[0].name_en or matches[0].name) if is_en else matches[0].name
                st.success(f"{_t('Reconocido como:', 'Recognized as:')} **{match_name}**")

with tab2:
    st.header(_t("Verificador de ecuaciones", "Equation Checker"))
    from dimensional.equations.checker import check_equation

    eq_str = st.text_input(_t("Ecuación", "Equation"), value="force = mass * acceleration")
    if eq_str and "=" in eq_str:
        left, right = eq_str.split("=", 1)
        try:
            is_consistent, l_dim, r_dim = check_equation(left, right, get_context())

            col1, col2 = st.columns(2)
            col1.metric(_t("Dimensión izquierda", "Left Dimension"), str(l_dim))
            col2.metric(_t("Dimensión derecha", "Right Dimension"), str(r_dim))

            if is_consistent:
                st.success(_t("Dimensionalmente consistente.", "Dimensionally consistent!"))
            else:
                st.error(_t("Dimensionalmente inconsistente.", "Dimensionally inconsistent!"))
        except Exception as e:
            st.error(f"Error: {e}")

with tab3:
    st.header(_t("Semejanza y escalas", "Similarity & Scaling"))
    st.write(
        _t(
            "Imponga criterios de semejanza para obtener factores de escala entre prototipo y modelo.",
            "Enforce similarity criteria to find scale factors between prototype and model.",
        )
    )

    known_scales_str = st.text_input(
        _t("Escalas conocidas (ej. length=0.04 density=1)", "Known scales (e.g. length=0.04 density=1)"),
        value="length=0.04 density=1 acceleration=1",
    )
    criteria_items = list(registry.dimensionless_numbers.values())
    criterion_labels = [(n.name_en or n.name) if is_en else n.name for n in criteria_items]
    selected_label = st.selectbox(_t("Criterio de semejanza", "Similarity Criterion"), options=criterion_labels)

    if st.button(_t("Resolver escalas", "Solve Scales")):
        try:
            scales_dict = {}
            for ks in known_scales_str.split():
                if "=" in ks:
                    k, v = ks.split("=")
                    scales_dict[k] = float(v)

            match = criteria_items[criterion_labels.index(selected_label)]
            from dimensional.catalog.matcher import extract_exponents

            group_exp = extract_exponents(match.definition)

            solver = SimilaritySolver([group_exp])
            result = solver.solve_scales(scales_dict)

            st.subheader(_t(r"Factores de escala ($\lambda$)", r"Scale Ratios ($\lambda$)"))
            for var, val in result.items():
                if val is not None:
                    st.write(rf"$\lambda_{{{var}}} = {val:.4g}$")
                else:
                    st.write(rf"$\lambda_{{{var}}} =$ {_t('Variable libre', 'Free variable')}")
        except Exception as e:
            st.error(f"Error: {e}")

with tab4:
    st.header(_t("Explorador del catálogo", "Catalog Explorer"))
    st.write(
        _t(
            "Explore la biblioteca integrada de números adimensionales.",
            "Browse the built-in library of dimensionless numbers.",
        )
    )

    for num in registry.dimensionless_numbers.values():
        num_name = (num.name_en or num.name) if is_en else num.name
        num_domain = (num.domain_en or num.domain) if is_en else num.domain
        num_interp = (num.interpretation_en or num.interpretation) if is_en else num.interpretation
        with st.expander(f"{num_name} ({', '.join(num.aliases)})"):
            st.write(f"**{_t('Definición:', 'Definition:')}** `{num.definition}`")
            st.write(f"**{_t('Dominio:', 'Domain:')}** {num_domain}")
            st.write(f"**{_t('Interpretación:', 'Interpretation:')}** {num_interp}")
            if hasattr(num, "references") and num.references:
                st.write(f"**{_t('Referencias:', 'References:')}**")
                for ref in num.references:
                    st.write(f"- {ref}")

st.sidebar.markdown(
    _t(
        """# dimensional
Motor computacional para análisis dimensional.
- Álgebra dimensional exacta
- Catálogo semántico adimensional
- Teorema Π de Buckingham con espacio nulo
- Restricciones de escala por semejanza
""",
        """# dimensional
Computational engine for dimensional analysis.
- Exact dimensional algebra
- Semantic dimensionless catalog
- Buckingham Pi with nullspace
- Similarity scale constraints
""",
    )
)
