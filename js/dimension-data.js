/**
 * dimensional — Catálogo de dimensiones SI, magnitudes físicas,
 * números adimensionales y casos canónicos de ingeniería.
 * Dominio público — CC0 1.0 Universal.
 */

const BASE_DIMENSIONS = [
    { id: 'M', symbol: 'M', html: 'M', latex: '\\mathsf{M}', name: 'Masa', unit: 'kg', unitName: 'kilogramo' },
    { id: 'L', symbol: 'L', html: 'L', latex: '\\mathsf{L}', name: 'Longitud', unit: 'm', unitName: 'metro' },
    { id: 'T', symbol: 'T', html: 'T', latex: '\\mathsf{T}', name: 'Tiempo', unit: 's', unitName: 'segundo' },
    { id: 'Theta', symbol: 'Θ', html: 'Θ', latex: '\\Theta', name: 'Temperatura termodinámica', unit: 'K', unitName: 'kelvin' },
    { id: 'I', symbol: 'I', html: 'I', latex: '\\mathsf{I}', name: 'Corriente eléctrica', unit: 'A', unitName: 'amperio' },
    { id: 'N', symbol: 'N', html: 'N', latex: '\\mathsf{N}', name: 'Cantidad de sustancia', unit: 'mol', unitName: 'mol' },
    { id: 'J', symbol: 'J', html: 'J', latex: '\\mathsf{J}', name: 'Intensidad luminosa', unit: 'cd', unitName: 'candela' }
];

const PHYSICAL_QUANTITIES = [
    // Magnitudes fundamentales
    { id: 'length', name: 'Longitud', symbol: 'L', html: '<var>L</var>', latex: 'L', dimension: { L: 1 }, unit: 'm', domain: 'Geometría', aliases: ['L', 'x', 'y', 'z', 'r', 'd', 'D', 'h_len', 's', 'R'] },
    { id: 'mass', name: 'Masa', symbol: 'm', html: '<var>m</var>', latex: 'm', dimension: { M: 1 }, unit: 'kg', domain: 'Mecánica', aliases: ['m', 'M'] },
    { id: 'time', name: 'Tiempo', symbol: 't', html: '<var>t</var>', latex: 't', dimension: { T: 1 }, unit: 's', domain: 'Cinemática', aliases: ['t', 'tau', 'time'] },
    { id: 'temperature', name: 'Temperatura', symbol: 'T', html: '<var>T</var>', latex: 'T', dimension: { Theta: 1 }, unit: 'K', domain: 'Termodinámica', aliases: ['T', 'theta', 'T_s', 'T_inf'] },
    { id: 'electric_current', name: 'Corriente eléctrica', symbol: 'I', html: '<var>I</var>', latex: 'I', dimension: { I: 1 }, unit: 'A', domain: 'Electromagnetismo', aliases: ['I', 'i'] },
    { id: 'amount_of_substance', name: 'Cantidad de sustancia', symbol: 'n', html: '<var>n</var>', latex: 'n', dimension: { N: 1 }, unit: 'mol', domain: 'Química', aliases: ['n'] },
    { id: 'luminous_intensity', name: 'Intensidad luminosa', symbol: 'I_v', html: '<var>I</var><sub>v</sub>', latex: 'I_v', dimension: { J: 1 }, unit: 'cd', domain: 'Óptica', aliases: ['I_v', 'Iv'] },

    // Geometría y cinemática
    { id: 'area', name: 'Área / superficie', symbol: 'A', html: '<var>A</var>', latex: 'A', dimension: { L: 2 }, unit: 'm²', domain: 'Geometría', aliases: ['A', 'S'] },
    { id: 'volume', name: 'Volumen', symbol: 'V', html: '<var>V</var>', latex: 'V', dimension: { L: 3 }, unit: 'm³', domain: 'Geometría', aliases: ['V', 'Vol'] },
    { id: 'velocity', name: 'Velocidad', symbol: 'v', html: '<var>v</var>', latex: 'v', dimension: { L: 1, T: -1 }, unit: 'm/s', domain: 'Cinemática', aliases: ['v', 'u', 'w', 'U'] },
    { id: 'acceleration', name: 'Aceleración', symbol: 'a', html: '<var>a</var>', latex: 'a', dimension: { L: 1, T: -2 }, unit: 'm/s²', domain: 'Cinemática', aliases: ['a'] },
    { id: 'gravity', name: 'Aceleración gravitatoria', symbol: 'g', html: '<var>g</var>', latex: 'g', dimension: { L: 1, T: -2 }, unit: 'm/s²', domain: 'Dinámica', aliases: ['g'] },
    { id: 'angular_velocity', name: 'Velocidad angular', symbol: 'ω', html: '<var>ω</var>', latex: '\\omega', dimension: { T: -1 }, unit: 'rad/s', domain: 'Cinemática', aliases: ['omega', 'w_rot', 'N_rot'] },
    { id: 'frequency', name: 'Frecuencia', symbol: 'f', html: '<var>f</var>', latex: 'f', dimension: { T: -1 }, unit: 'Hz', domain: 'Dinámica', aliases: ['f', 'nu_freq'] },
    { id: 'volumetric_flow', name: 'Caudal volumétrico', symbol: 'Q', html: '<var>Q</var>', latex: 'Q', dimension: { L: 3, T: -1 }, unit: 'm³/s', domain: 'Mecánica de fluidos', aliases: ['Q', 'Q_flow'] },
    { id: 'mass_flow', name: 'Caudal másico', symbol: 'ṁ', html: '<var>ṁ</var>', latex: '\\dot{m}', dimension: { M: 1, T: -1 }, unit: 'kg/s', domain: 'Mecánica de fluidos', aliases: ['mdot', 'm_dot'] },

    // Dinámica y mecánica de fluidos
    { id: 'force', name: 'Fuerza', symbol: 'F', html: '<var>F</var>', latex: 'F', dimension: { M: 1, L: 1, T: -2 }, unit: 'N', domain: 'Dinámica', aliases: ['F', 'W', 'T_force'] },
    { id: 'drag_force', name: 'Fuerza de arrastre', symbol: 'F_d', html: '<var>F</var><sub>d</sub>', latex: 'F_d', dimension: { M: 1, L: 1, T: -2 }, unit: 'N', domain: 'Mecánica de fluidos', aliases: ['F_d', 'Fd', 'D_force'] },
    { id: 'lift_force', name: 'Fuerza de sustentación', symbol: 'F_l', html: '<var>F</var><sub>l</sub>', latex: 'F_l', dimension: { M: 1, L: 1, T: -2 }, unit: 'N', domain: 'Aerodinámica', aliases: ['F_l', 'Fl', 'L_force'] },
    { id: 'density', name: 'Densidad', symbol: 'ρ', html: '<var>ρ</var>', latex: '\\rho', dimension: { M: 1, L: -3 }, unit: 'kg/m³', domain: 'Mecánica de fluidos', aliases: ['rho'] },
    { id: 'pressure', name: 'Presión / esfuerzo', symbol: 'p', html: '<var>p</var>', latex: 'p', dimension: { M: 1, L: -1, T: -2 }, unit: 'Pa', domain: 'Mecánica de fluidos', aliases: ['p', 'sigma_stress'] },
    { id: 'delta_p', name: 'Caída de presión', symbol: 'Δp', html: 'Δ<var>p</var>', latex: '\\Delta p', dimension: { M: 1, L: -1, T: -2 }, unit: 'Pa', domain: 'Mecánica de fluidos', aliases: ['delta_p', 'dp', 'Delta_p'] },
    { id: 'dynamic_viscosity', name: 'Viscosidad dinámica', symbol: 'μ', html: '<var>μ</var>', latex: '\\mu', dimension: { M: 1, L: -1, T: -1 }, unit: 'Pa·s', domain: 'Mecánica de fluidos', aliases: ['mu', 'eta'] },
    { id: 'kinematic_viscosity', name: 'Viscosidad cinemática', symbol: 'ν', html: '<var>ν</var>', latex: '\\nu', dimension: { L: 2, T: -1 }, unit: 'm²/s', domain: 'Mecánica de fluidos', aliases: ['nu'] },
    { id: 'surface_tension', name: 'Tensión superficial', symbol: 'σ', html: '<var>σ</var>', latex: '\\sigma', dimension: { M: 1, T: -2 }, unit: 'N/m', domain: 'Mecánica de fluidos', aliases: ['sigma', 'gamma_surf'] },
    { id: 'energy', name: 'Energía / trabajo', symbol: 'E', html: '<var>E</var>', latex: 'E', dimension: { M: 1, L: 2, T: -2 }, unit: 'J', domain: 'Termodinámica', aliases: ['E', 'W_work', 'U_int', 'H_enthalpy'] },
    { id: 'specific_energy', name: 'Energía específica (gH)', symbol: 'gH', html: '<var>gH</var>', latex: 'gH', dimension: { L: 2, T: -2 }, unit: 'J/kg', domain: 'Mecánica de fluidos', aliases: ['gH', 'e_spec'] },
    { id: 'power', name: 'Potencia', symbol: 'P', html: '<var>P</var>', latex: 'P', dimension: { M: 1, L: 2, T: -3 }, unit: 'W', domain: 'Mecánica', aliases: ['P', 'P_pow', 'Power'] },
    { id: 'torque', name: 'Momento / par torsor', symbol: 'M_t', html: '<var>M</var><sub>t</sub>', latex: 'M_t', dimension: { M: 1, L: 2, T: -2 }, unit: 'N·m', domain: 'Mecánica', aliases: ['Torque', 'M_torque', 'M_t'] },
    { id: 'roughness', name: 'Rugosidad absoluta', symbol: 'ε', html: '<var>ε</var>', latex: '\\varepsilon', dimension: { L: 1 }, unit: 'm', domain: 'Mecánica de fluidos', aliases: ['epsilon', 'k_rough', 'eps'] },
    { id: 'speed_of_sound', name: 'Velocidad del sonido', symbol: 'c', html: '<var>c</var>', latex: 'c', dimension: { L: 1, T: -1 }, unit: 'm/s', domain: 'Acústica / aerodinámica', aliases: ['c', 'c_sound', 'a_sound'] },
    { id: 'friction_factor', name: 'Factor de fricción (Darcy)', symbol: 'f_D', html: '<var>f</var><sub>D</sub>', latex: 'f_D', dimension: {}, unit: '1', domain: 'Mecánica de fluidos', aliases: ['f_D', 'f_darcy'] },
    { id: 'mean_free_path', name: 'Recorrido libre medio', symbol: 'λ_mfp', html: '<var>λ</var><sub>mfp</sub>', latex: '\\lambda_{\\mathrm{mfp}}', dimension: { L: 1 }, unit: 'm', domain: 'Gases enrarecidos', aliases: ['lambda_mfp', 'mfp'] },

    // Termodinámica y transferencia de calor
    { id: 'thermal_conductivity', name: 'Conductividad térmica', symbol: 'k', html: '<var>k</var>', latex: 'k', dimension: { M: 1, L: 1, T: -3, Theta: -1 }, unit: 'W/(m·K)', domain: 'Transferencia de calor', aliases: ['k', 'k_cond', 'lambda_th'] },
    { id: 'heat_transfer_coef', name: 'Coeficiente de convección', symbol: 'h', html: '<var>h</var>', latex: 'h', dimension: { M: 1, T: -3, Theta: -1 }, unit: 'W/(m²·K)', domain: 'Transferencia de calor', aliases: ['h', 'h_conv'] },
    { id: 'specific_heat', name: 'Calor específico', symbol: 'c_p', html: '<var>c</var><sub>p</sub>', latex: 'c_p', dimension: { L: 2, T: -2, Theta: -1 }, unit: 'J/(kg·K)', domain: 'Termodinámica', aliases: ['cp', 'c_p', 'cv', 'c_heat'] },
    { id: 'thermal_diffusivity', name: 'Difusividad térmica', symbol: 'α', html: '<var>α</var>', latex: '\\alpha', dimension: { L: 2, T: -1 }, unit: 'm²/s', domain: 'Transferencia de calor', aliases: ['alpha', 'a_th'] },
    { id: 'thermal_expansion', name: 'Coef. dilatación volumétrica', symbol: 'β', html: '<var>β</var>', latex: '\\beta', dimension: { Theta: -1 }, unit: '1/K', domain: 'Termodinámica', aliases: ['beta', 'beta_th'] },
    { id: 'delta_T', name: 'Salto térmico', symbol: 'ΔT', html: 'Δ<var>T</var>', latex: '\\Delta T', dimension: { Theta: 1 }, unit: 'K', domain: 'Transferencia de calor', aliases: ['delta_T', 'dT', 'Delta_T'] },
    { id: 'heat_flux', name: 'Densidad de flujo térmico', symbol: 'q″', html: '<var>q</var>″', latex: 'q^{\\prime\\prime}', dimension: { M: 1, T: -3 }, unit: 'W/m²', domain: 'Transferencia de calor', aliases: ['q_flux', 'q_dot'] },

    // Transferencia de masa
    { id: 'mass_diffusivity', name: 'Difusividad de masa', symbol: 'D_AB', html: '<var>D</var><sub>AB</sub>', latex: 'D_{AB}', dimension: { L: 2, T: -1 }, unit: 'm²/s', domain: 'Transferencia de masa', aliases: ['D_AB', 'D_mass'] },
    { id: 'mass_transfer_coef', name: 'Coef. transferencia de masa', symbol: 'k_c', html: '<var>k</var><sub>c</sub>', latex: 'k_c', dimension: { L: 1, T: -1 }, unit: 'm/s', domain: 'Transferencia de masa', aliases: ['k_c', 'kc'] },

    // Electromagnetismo
    { id: 'electric_charge', name: 'Carga eléctrica', symbol: 'q', html: '<var>q</var>', latex: 'q', dimension: { T: 1, I: 1 }, unit: 'C', domain: 'Electromagnetismo', aliases: ['q', 'q_charge', 'Q_charge'] },
    { id: 'electric_potential', name: 'Potencial eléctrico / tensión', symbol: 'V_e', html: '<var>V</var><sub>e</sub>', latex: 'V_e', dimension: { M: 1, L: 2, T: -3, I: -1 }, unit: 'V', domain: 'Electromagnetismo', aliases: ['V_e', 'V_pot', 'U_volt'] },
    { id: 'electrical_resistance', name: 'Resistencia eléctrica', symbol: 'R_e', html: '<var>R</var><sub>e</sub>', latex: 'R_e', dimension: { M: 1, L: 2, T: -3, I: -2 }, unit: 'Ω', domain: 'Electromagnetismo', aliases: ['R_e', 'R_elec', 'R_ohm'] },
    { id: 'capacitance', name: 'Capacitancia', symbol: 'C_e', html: '<var>C</var><sub>e</sub>', latex: 'C_e', dimension: { M: -1, L: -2, T: 4, I: 2 }, unit: 'F', domain: 'Electromagnetismo', aliases: ['C_e', 'C_elec'] },
    { id: 'inductance', name: 'Inductancia', symbol: 'L_e', html: '<var>L</var><sub>e</sub>', latex: 'L_e', dimension: { M: 1, L: 2, T: -2, I: -2 }, unit: 'H', domain: 'Electromagnetismo', aliases: ['L_e', 'L_ind'] },
    { id: 'magnetic_flux_density', name: 'Inducción magnética', symbol: 'B', html: '<var>B</var>', latex: 'B', dimension: { M: 1, T: -2, I: -1 }, unit: 'T', domain: 'Electromagnetismo', aliases: ['B', 'B_field'] }
];

/**
 * Helper: equivalencia de familias de variables para reconocimiento algebraico
 * (p. ej. drag_force y force comparten rol físico de fuerza; delta_p y pressure comparten presión).
 */
const QUANTITY_CANONICAL_ROLE = {
    drag_force: 'force',
    lift_force: 'force',
    delta_p: 'pressure',
    gravity: 'gravity',
    acceleration: 'gravity',
    speed_of_sound: 'speed_of_sound',
    roughness: 'roughness'
};

const DIMENSIONLESS_NUMBERS = [
    {
        id: 'reynolds',
        name: 'Número de Reynolds',
        symbol: 'Re',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>ρ</var> <var>v</var> <var>L</var></span><span class="math-den"><var>μ</var></span></span> = <span class="math-frac"><span class="math-num"><var>v</var> <var>L</var></span><span class="math-den"><var>ν</var></span></span>',
        formula: '\\frac{\\rho v L}{\\mu} = \\frac{v L}{\\nu}',
        definition: 'rho * v * L / mu',
        signatures: [
            { density: 1, velocity: 1, length: 1, dynamic_viscosity: -1 },
            { velocity: 1, length: 1, kinematic_viscosity: -1 }
        ],
        domain: 'Mecánica de fluidos',
        physicalRatio: 'Fuerzas inerciales / fuerzas viscosas',
        interpretation: 'Gobierna el régimen hidrodinámico. En conductos cerrados: laminar si Re < 2300, transición 2300 < Re < 4000, turbulento si Re > 4000. En cuerpos romos rige el desprendimiento de vórtices y el espesor de capa límite.',
        asymptotics: 'Re → 0: flujo de Stokes (inercia despreciable). Re → ∞: capa límite de Prandtl y turbulencia desarrollada.',
        references: 'Reynolds, O. (1883). Phil. Trans. R. Soc. Lond.'
    },
    {
        id: 'froude',
        name: 'Número de Froude',
        symbol: 'Fr',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>v</var></span><span class="math-den">√(<var>g</var> <var>L</var>)</span></span>',
        formula: '\\frac{v}{\\sqrt{g L}}',
        definition: 'v / sqrt(g * L)',
        signatures: [
            { velocity: 1, gravity: -0.5, length: -0.5 }
        ],
        domain: 'Hidráulica de canales y naval',
        physicalRatio: 'Fuerzas inerciales / fuerzas gravitatorias',
        interpretation: 'Rige flujos con superficie libre (canales, aliviaderos, cascos de buques). Fr < 1: subcrítico; Fr = 1: crítico; Fr > 1: supercrítico con posible resalto hidráulico.',
        asymptotics: 'Fr ≪ 1: ondas superficiales viajan más rápido que el flujo. Fr ≫ 1: las perturbaciones no se propagan aguas arriba.',
        references: 'Froude, W. (1868). Observations on the Hull of the HMS Greyhound.'
    },
    {
        id: 'mach',
        name: 'Número de Mach',
        symbol: 'Ma',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>v</var></span><span class="math-den"><var>c</var></span></span>',
        formula: '\\frac{v}{c}',
        definition: 'v / c',
        signatures: [
            { velocity: 1, speed_of_sound: -1 }
        ],
        domain: 'Aerodinámica y flujo compresible',
        physicalRatio: 'Velocidad de flujo / velocidad del sonido local',
        interpretation: 'Mide los efectos de compresibilidad. Si Ma < 0,3 la variación de densidad es menor al 5 % y puede asumirse flujo incompresible. Ma = 1: sónico; Ma > 1: supersónico con ondas de choque.',
        asymptotics: 'Ma → 0: ecuaciones incompresibles de Navier-Stokes. Ma ≫ 1: régimen hipersónico con efectos térmicos y químicos.',
        references: 'Mach, E. (1887). Akademie der Wissenschaften, Wien.'
    },
    {
        id: 'nusselt',
        name: 'Número de Nusselt',
        symbol: 'Nu',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>h</var> <var>L</var></span><span class="math-den"><var>k</var></span></span>',
        formula: '\\frac{h L}{k}',
        definition: 'h * L / k',
        signatures: [
            { heat_transfer_coef: 1, length: 1, thermal_conductivity: -1 }
        ],
        domain: 'Transferencia de calor',
        physicalRatio: 'Convección térmica / conducción a través del fluido',
        interpretation: 'Gradiente adimensional de temperatura en la interfase fluido-sólido. Nu = 1 corresponde a conducción pura en fluido estancado; Nu ≫ 1 indica convección intensa.',
        asymptotics: 'Nu = 1: conducción pura. Flujo turbulento interno: Nu ≈ 0,023 · Re^0,8 · Pr^0,4 (Dittus-Boelter).',
        references: 'Nusselt, W. (1915). Das Grundgesetz des Wärmeüberganges.'
    },
    {
        id: 'prandtl',
        name: 'Número de Prandtl',
        symbol: 'Pr',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>ν</var></span><span class="math-den"><var>α</var></span></span> = <span class="math-frac"><span class="math-num"><var>c</var><sub>p</sub> <var>μ</var></span><span class="math-den"><var>k</var></span></span>',
        formula: '\\frac{\\nu}{\\alpha} = \\frac{c_p \\mu}{k}',
        definition: 'nu / alpha',
        signatures: [
            { kinematic_viscosity: 1, thermal_diffusivity: -1 },
            { specific_heat: 1, dynamic_viscosity: 1, thermal_conductivity: -1 }
        ],
        domain: 'Transferencia de calor',
        physicalRatio: 'Difusividad de momento / difusividad térmica',
        interpretation: 'Propiedad termofísica del fluido independiente de la geometría. Relaciona el espesor de las capas límite hidrodinámica y térmica (δ/δ_t ~ Pr^(1/3)). Metales líquidos: ~0,01; gases: ~0,7; agua: 2–10; aceites: 10²–10⁵.',
        asymptotics: 'Pr ≪ 1: capa límite térmica mucho más gruesa que la viscosa. Pr ≫ 1: difusión térmica confinada cerca de la pared.',
        references: 'Prandtl, L. (1904). Verh. III. Int. Math. Kongr., Heidelberg.'
    },
    {
        id: 'weber',
        name: 'Número de Weber',
        symbol: 'We',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>ρ</var> <var>v</var><sup>2</sup> <var>L</var></span><span class="math-den"><var>σ</var></span></span>',
        formula: '\\frac{\\rho v^2 L}{\\sigma}',
        definition: 'rho * v^2 * L / sigma',
        signatures: [
            { density: 1, velocity: 2, length: 1, surface_tension: -1 }
        ],
        domain: 'Mecánica de fluidos e interfases',
        physicalRatio: 'Fuerzas inerciales / fuerzas de tensión superficial',
        interpretation: 'Determina la estabilidad de gotas, burbujas y atomización de chorros líquidos. Un valor crítico We_c ≈ 10–12 desencadena la fragmentación secundaria de gotas.',
        asymptotics: 'We ≪ 1: domina la tensión superficial (gotas esféricas). We ≫ 1: la inercia fragmenta la interfase.',
        references: 'Weber, M. (1930). Jahrbuch der Schiffbautechnischen Gesellschaft.'
    },
    {
        id: 'grashof',
        name: 'Número de Grashof',
        symbol: 'Gr',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>g</var> <var>β</var> Δ<var>T</var> <var>L</var><sup>3</sup></span><span class="math-den"><var>ν</var><sup>2</sup></span></span>',
        formula: '\\frac{g \\beta \\Delta T L^3}{\\nu^2}',
        definition: 'g * beta * delta_T * L^3 / nu^2',
        signatures: [
            { gravity: 1, thermal_expansion: 1, delta_T: 1, length: 3, kinematic_viscosity: -2 }
        ],
        domain: 'Convección natural',
        physicalRatio: 'Fuerzas de flotación térmica / fuerzas viscosas',
        interpretation: 'Rige el flujo inducido por gradientes de densidad térmica bajo gravedad. Cumple en convección libre un papel análogo a Re² en convección forzada.',
        asymptotics: 'Gr/Re² ≪ 1: convección forzada. Gr/Re² ≫ 1: convección natural. Gr/Re² ~ 1: convección mixta.',
        references: 'Grashof, F. (1886). Theoretische Maschinenlehre.'
    },
    {
        id: 'rayleigh',
        name: 'Número de Rayleigh',
        symbol: 'Ra',
        formulaHtml: '<var>Gr</var> · <var>Pr</var> = <span class="math-frac"><span class="math-num"><var>g</var> <var>β</var> Δ<var>T</var> <var>L</var><sup>3</sup></span><span class="math-den"><var>ν</var> <var>α</var></span></span>',
        formula: 'Gr \\cdot Pr = \\frac{g \\beta \\Delta T L^3}{\\nu \\alpha}',
        definition: 'g * beta * delta_T * L^3 / (nu * alpha)',
        signatures: [
            { gravity: 1, thermal_expansion: 1, delta_T: 1, length: 3, kinematic_viscosity: -1, thermal_diffusivity: -1 }
        ],
        domain: 'Convección natural',
        physicalRatio: 'Flotación térmica / amortiguamiento viscoso y difusión térmica',
        interpretation: 'Parámetro crítico de estabilidad de Rayleigh-Bénard y convección natural. En placa vertical, transición a turbulencia alrededor de Ra ≈ 10⁹.',
        asymptotics: 'Ra < Ra_crit: fluido en reposo, transferencia por conducción. Ra > Ra_crit: celdas convectivas.',
        references: 'Rayleigh, Lord (1916). Phil. Mag. Ser. 6, 32.'
    },
    {
        id: 'euler',
        name: 'Número de Euler',
        symbol: 'Eu',
        formulaHtml: '<span class="math-frac"><span class="math-num">Δ<var>p</var></span><span class="math-den"><var>ρ</var> <var>v</var><sup>2</sup></span></span>',
        formula: '\\frac{\\Delta p}{\\rho v^2}',
        definition: 'delta_p / (rho * v^2)',
        signatures: [
            { pressure: 1, density: -1, velocity: -2 }
        ],
        domain: 'Mecánica de fluidos',
        physicalRatio: 'Fuerzas de presión / fuerzas inerciales',
        interpretation: 'Relaciona caídas de presión con la energía cinética por unidad de volumen del flujo. Ligado directamente al coeficiente de presión C_p y al número de cavitación.',
        asymptotics: 'En flujo incompresible no viscoso estacionario, Eu permanece constante a lo largo de una línea de corriente.',
        references: 'Euler, L. (1757). Hist. Acad. Roy. Berlin.'
    },
    {
        id: 'strouhal',
        name: 'Número de Strouhal',
        symbol: 'St',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>f</var> <var>L</var></span><span class="math-den"><var>v</var></span></span>',
        formula: '\\frac{f L}{v}',
        definition: 'f * L / v',
        signatures: [
            { frequency: 1, length: 1, velocity: -1 }
        ],
        domain: 'Aeroacústica y flujo pulsátil',
        physicalRatio: 'Frecuencia de desprendimiento / tasa convectiva',
        interpretation: 'Caracteriza el desprendimiento alternado de vórtices de Von Kármán detrás de cuerpos romos (cilindros, chimeneas, cables). En régimen subcrítico para cilindros circulares: St ≈ 0,20–0,21.',
        asymptotics: 'St ≪ 1: régimen cuasiestacionario. St ≈ 0,2: posible acoplamiento aeroelástico (VIV).',
        references: 'Strouhal, V. (1878). Ann. Phys. Chem.'
    },
    {
        id: 'peclet',
        name: 'Número de Péclet',
        symbol: 'Pe',
        formulaHtml: '<var>Re</var> · <var>Pr</var> = <span class="math-frac"><span class="math-num"><var>v</var> <var>L</var></span><span class="math-den"><var>α</var></span></span> = <span class="math-frac"><span class="math-num"><var>ρ</var> <var>v</var> <var>L</var> <var>c</var><sub>p</sub></span><span class="math-den"><var>k</var></span></span>',
        formula: 'Re \\cdot Pr = \\frac{v L}{\\alpha}',
        definition: 'v * L / alpha',
        signatures: [
            { velocity: 1, length: 1, thermal_diffusivity: -1 },
            { density: 1, velocity: 1, length: 1, specific_heat: 1, thermal_conductivity: -1 }
        ],
        domain: 'Transferencia de calor y masa',
        physicalRatio: 'Transporte advectivo / difusión molecular',
        interpretation: 'Compara el transporte macroscópico por advección frente a la difusión térmica. Pe ≫ 1 implica predominio advectivo y capas límite delgadas; Pe ≪ 1 implica difusión isotrópica.',
        asymptotics: 'Pe → 0: régimen difusivo elíptico (Laplace). Pe → ∞: transporte advectivo hiperbólico.',
        references: 'Péclet, J. C. E. (1843). Traité de la chaleur.'
    },
    {
        id: 'biot',
        name: 'Número de Biot',
        symbol: 'Bi',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>h</var> <var>L</var><sub>c</sub></span><span class="math-den"><var>k</var><sub>s</sub></span></span>',
        formula: '\\frac{h L_c}{k_s}',
        definition: 'h * L / k',
        signatures: [], // Comparte forma con Nu; se distingue físicamente por k_s (sólido) vs k_f (fluido).
        domain: 'Conducción transitoria',
        physicalRatio: 'Resistencia conductiva interna (sólido) / resistencia convectiva superficial',
        interpretation: 'Define la validez del modelo de capacitancia concentrada. Si Bi < 0,1 el gradiente térmico interno del sólido es despreciable (< 5 %) y la temperatura puede tratarse como espacialmente uniforme.',
        asymptotics: 'Bi < 0,1: temperatura interna uniforme. Bi ≫ 1: la conducción interna limita la tasa de enfriamiento.',
        references: 'Biot, J. B. (1804). Bull. Soc. Philomath.'
    },
    {
        id: 'fourier',
        name: 'Número de Fourier',
        symbol: 'Fo',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>α</var> <var>t</var></span><span class="math-den"><var>L</var><sub>c</sub><sup>2</sup></span></span>',
        formula: '\\frac{\\alpha t}{L_c^2}',
        definition: 'alpha * t / L^2',
        signatures: [
            { thermal_diffusivity: 1, time: 1, length: -2 }
        ],
        domain: 'Conducción transitoria',
        physicalRatio: 'Tasa de conducción térmica / tasa de almacenamiento térmico',
        interpretation: 'Tiempo térmico adimensional en conducción transitoria. Para Fo > 0,2 la aproximación de primer término en series de Fourier presenta error inferior al 1 %.',
        asymptotics: 'Fo ≪ 1: régimen de sólido semiinfinito. Fo ≫ 1: aproximación al equilibrio estacionario.',
        references: 'Fourier, J. (1822). Théorie analytique de la chaleur.'
    },
    {
        id: 'schmidt',
        name: 'Número de Schmidt',
        symbol: 'Sc',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>ν</var></span><span class="math-den"><var>D</var><sub>AB</sub></span></span>',
        formula: '\\frac{\\nu}{D_{AB}}',
        definition: 'nu / D_AB',
        signatures: [
            { kinematic_viscosity: 1, mass_diffusivity: -1 }
        ],
        domain: 'Transferencia de masa',
        physicalRatio: 'Difusividad de momento / difusividad de masa molecular',
        interpretation: 'Análogo en transporte de masa al número de Prandtl. Relaciona capas límite de velocidad y concentración (δ/δ_c ~ Sc^(1/3)). Gases: 0,6–2; líquidos: ~10³.',
        asymptotics: 'Sc ≈ 1: espesores de capa límite de momento y concentración comparables.',
        references: 'Schmidt, E. (1929). Ges. Wiss. Göttingen.'
    },
    {
        id: 'sherwood',
        name: 'Número de Sherwood',
        symbol: 'Sh',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>k</var><sub>c</sub> <var>L</var></span><span class="math-den"><var>D</var><sub>AB</sub></span></span>',
        formula: '\\frac{k_c L}{D_{AB}}',
        definition: 'k_c * L / D_AB',
        signatures: [
            { mass_transfer_coef: 1, length: 1, mass_diffusivity: -1 }
        ],
        domain: 'Transferencia de masa',
        physicalRatio: 'Transferencia convectiva de masa / difusión molecular pura',
        interpretation: 'Análogo en transferencia de masa al número de Nusselt. Representa el gradiente adimensional de concentración en la superficie.',
        asymptotics: 'Sh = 2: límite inferior para una esfera en medio infinito en reposo.',
        references: 'Sherwood, T. K. (1937). Absorption and Extraction.'
    },
    {
        id: 'knudsen',
        name: 'Número de Knudsen',
        symbol: 'Kn',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>λ</var><sub>mfp</sub></span><span class="math-den"><var>L</var></span></span>',
        formula: '\\frac{\\lambda_{\\mathrm{mfp}}}{L}',
        definition: 'lambda_mfp / L',
        signatures: [
            { mean_free_path: 1, length: -1 }
        ],
        domain: 'Gases enrarecidos y microfluídica',
        physicalRatio: 'Recorrido libre medio molecular / longitud característica',
        interpretation: 'Define la validez de la hipótesis del continuo. Kn < 10⁻³: continuo sin deslizamiento; 10⁻³ < Kn < 0,1: flujo con deslizamiento; 0,1 < Kn < 10: transición; Kn > 10: flujo molecular libre.',
        asymptotics: 'Kn → 0: validez plena de Navier-Stokes con condición de adherencia.',
        references: 'Knudsen, M. (1909). Ann. Phys.'
    },
    {
        id: 'womersley',
        name: 'Número de Womersley',
        symbol: 'Wo',
        formulaHtml: '<var>L</var> · √(<span class="math-frac"><span class="math-num"><var>ω</var> <var>ρ</var></span><span class="math-den"><var>μ</var></span></span>)',
        formula: 'L \\sqrt{\\frac{\\omega \\rho}{\\mu}}',
        definition: 'L * sqrt(omega * rho / mu)',
        signatures: [
            { length: 1, angular_velocity: 0.5, density: 0.5, dynamic_viscosity: -0.5 },
            { length: 1, angular_velocity: 0.5, kinematic_viscosity: -0.5 }
        ],
        domain: 'Flujo pulsátil y biomecánica',
        physicalRatio: 'Fuerzas inerciales transitorias / fuerzas viscosas',
        interpretation: 'Frecuencia adimensional en flujos pulsátiles (hemodinámica arterial, bombas oscilantes). Wo < 1: perfil parabólico cuasiestacionario de Poiseuille. Wo > 10: perfil plano con desfase de 90° respecto al gradiente de presión.',
        asymptotics: 'Wo ≪ 1: régimen viscoso cuasiestacionario. Wo ≫ 1: perfil plano dominado por inercia transitoria.',
        references: 'Womersley, J. R. (1955). J. Physiol.'
    },
    {
        id: 'drag_coefficient',
        name: 'Coeficiente de arrastre (forma adimensional)',
        symbol: 'C_d',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>F</var><sub>d</sub></span><span class="math-den"><var>ρ</var> <var>v</var><sup>2</sup> <var>L</var><sup>2</sup></span></span>',
        formula: '\\frac{F_d}{\\rho v^2 L^2}',
        definition: 'F_d / (rho * v^2 * L^2)',
        signatures: [
            { force: 1, density: -1, velocity: -2, length: -2 },
            { force: 1, density: -1, velocity: -2, area: -1 }
        ],
        domain: 'Aerodinámica / hidrodinámica',
        physicalRatio: 'Fuerza de resistencia / presión dinámica por área de referencia',
        interpretation: 'Adimensionaliza la fuerza total de arrastre (sin el factor convencional 1/2, que el análisis dimensional no determina). En esfera en régimen de Stokes: C_d = 24/Re; en subcrítico: ~0,44; tras crisis de arrastre (Re ~ 3·10⁵): ~0,1.',
        asymptotics: 'Re < 1: ley de Stokes (C_d ∝ Re⁻¹). Re > 10³: separación inercial con C_d aproximadamente constante.',
        references: 'Prandtl, L. & Tietjens, O. G. (1934).'
    },
    {
        id: 'relative_roughness',
        name: 'Rugosidad relativa',
        symbol: 'ε/D',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>ε</var></span><span class="math-den"><var>L</var></span></span>',
        formula: '\\frac{\\varepsilon}{L}',
        definition: 'epsilon / L',
        signatures: [
            { roughness: 1, length: -1 }
        ],
        domain: 'Mecánica de fluidos',
        physicalRatio: 'Altura media de asperezas / diámetro hidráulico',
        interpretation: 'Parámetro geométrico del diagrama de Moody. En régimen completamente rugoso a alto Reynolds, el factor de fricción depende exclusivamente de ε/D.',
        asymptotics: 'ε/D → 0: tubería hidráulicamente lisa (ley de Prandtl-Kármán).',
        references: 'Nikuradse, J. (1933); Moody, L. F. (1944).'
    },
    {
        id: 'flow_coefficient',
        name: 'Coeficiente de caudal (turbomáquinas)',
        symbol: 'C_Q',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>Q</var></span><span class="math-den"><var>ω</var> <var>L</var><sup>3</sup></span></span>',
        formula: '\\frac{Q}{\\omega L^3}',
        definition: 'Q / (omega * L^3)',
        signatures: [
            { volumetric_flow: 1, angular_velocity: -1, length: -3 }
        ],
        domain: 'Turbomáquinas hidráulicas',
        physicalRatio: 'Caudal volumétrico / caudal característico de barrido',
        interpretation: 'Invariante cinemático de bombas y turbinas geométricamente semejantes. Fundamenta la primera ley de afinidad: Q ∝ ω D³.',
        asymptotics: 'A eficiencia máxima (BEP), C_Q se mantiene constante para máquinas homólogas.',
        references: 'Rateau, A. (1900); Stepanoff, A. J. (1957).'
    },
    {
        id: 'head_coefficient',
        name: 'Coeficiente manométrico (turbomáquinas)',
        symbol: 'C_H',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>gH</var></span><span class="math-den"><var>ω</var><sup>2</sup> <var>L</var><sup>2</sup></span></span>',
        formula: '\\frac{gH}{\\omega^2 L^2}',
        definition: 'gH / (omega^2 * L^2)',
        signatures: [
            { specific_energy: 1, angular_velocity: -2, length: -2 }
        ],
        domain: 'Turbomáquinas hidráulicas',
        physicalRatio: 'Energía específica impartida / energía cinética periférica',
        interpretation: 'Invariante energético de turbomáquinas. Fundamenta la segunda ley de afinidad: gH ∝ ω² D².',
        asymptotics: 'Relacionado con el coeficiente de potencia C_P = P / (ρ ω³ D⁵) mediante el rendimiento hidráulico.',
        references: 'Stepanoff, A. J. (1957). Centrifugal and Axial Flow Pumps.'
    },
    {
        id: 'power_coefficient',
        name: 'Coeficiente de potencia (turbomáquinas)',
        symbol: 'C_P',
        formulaHtml: '<span class="math-frac"><span class="math-num"><var>P</var></span><span class="math-den"><var>ρ</var> <var>ω</var><sup>3</sup> <var>L</var><sup>5</sup></span></span>',
        formula: '\\frac{P}{\\rho \\omega^3 L^5}',
        definition: 'P / (rho * omega^3 * L^5)',
        signatures: [
            { power: 1, density: -1, angular_velocity: -3, length: -5 }
        ],
        domain: 'Turbomáquinas hidráulicas',
        physicalRatio: 'Potencia en eje / potencia dinámica característica',
        interpretation: 'Invariante de potencia para bombas, ventiladores y turbinas homólogas. Fundamenta la tercera ley de afinidad: P ∝ ρ ω³ D⁵.',
        asymptotics: 'En flujo turbulento con Reynolds elevado, C_P es función directa de C_Q.',
        references: 'Stepanoff, A. J. (1957).'
    }
];

const ENGINEERING_PRESETS = [
    {
        id: 'drag_sphere',
        title: 'Fuerza de arrastre en esfera fluida',
        description: 'Resistencia hidrodinámica o aerodinámica F_d sobre un cuerpo sumergido en función de densidad ρ, velocidad v, longitud característica L y viscosidad dinámica μ.',
        quantities: ['density', 'velocity', 'length', 'drag_force', 'dynamic_viscosity'],
        theory: 'Con 5 variables (ρ, v, L, F_d, μ) y 3 dimensiones activas (M, L, T), el teorema Π entrega k = 5 − 3 = 2 grupos independientes: C_d = Φ(Re). El análisis dimensional fija la relación funcional, pero no determina la forma de Φ ni el factor convencional 1/2.'
    },
    {
        id: 'simple_pendulum',
        title: 'Período del péndulo simple',
        description: 'Oscilación de un péndulo gravitatorio (L, g, m, t), demostrando algebraicamente la independencia respecto de la masa m.',
        quantities: ['length', 'gravity', 'mass', 'time'],
        theory: 'La dimensión M aparece únicamente en la masa m, por lo que su exponente en el espacio nulo es estrictamente 0. El único grupo es g · t² / L, que conduce a t = C · √(L/g), donde C (2π para pequeñas amplitudes) no puede obtenerse dimensionalmente.'
    },
    {
        id: 'darcy_weisbach',
        title: 'Pérdida de carga en tuberías (Darcy-Weisbach)',
        description: 'Caída de presión Δp en conductos circulares rugosos para flujo estacionario incompresible (ρ, v, L, Δp, μ, ε).',
        quantities: ['density', 'velocity', 'length', 'delta_p', 'dynamic_viscosity', 'roughness'],
        theory: 'Con 6 variables y rango 3 se obtienen 3 grupos independientes: Euler (Δp / ρv²), inverso de Reynolds (μ / ρvL) y rugosidad relativa (ε / L), base algebraica del diagrama de Moody.'
    },
    {
        id: 'taylor_blast',
        title: 'Onda de choque de G. I. Taylor (1947)',
        description: 'Expansión radial de una onda de choque intensa en función de densidad ambiental ρ, energía liberada E, tiempo t y radio L.',
        quantities: ['density', 'energy', 'time', 'length'],
        theory: 'Con 4 variables y rango 3 existe un único invariante adimensional: ρ L⁵ / (E t²), lo que impone L(t) = C · (E/ρ)^(1/5) · t^(2/5). Taylor estimó así la energía de la prueba Trinity (1945) a partir de secuencias fotográficas públicas.'
    },
    {
        id: 'convection_dittus',
        title: 'Convección térmica forzada en conducto',
        description: 'Transferencia de calor en flujo interno (ρ, v, L, k, h, μ, c_p) sobre cuatro dimensiones fundamentales (M, L, T, Θ).',
        quantities: ['density', 'velocity', 'length', 'thermal_conductivity', 'heat_transfer_coef', 'dynamic_viscosity', 'specific_heat'],
        theory: 'Con 7 variables y rango 4 surgen 3 grupos independientes equivalentes a Nusselt (Nu), Reynolds (Re) y Péclet (Pe = Re · Pr), que equivalen por cambio de base a Nu = Φ(Re, Pr).'
    },
    {
        id: 'surface_waves',
        title: 'Propagación de ondas superficiales',
        description: 'Ondas en interfase líquido-gas bajo acción combinada de gravedad g y tensión superficial σ (ρ, v, L, g, σ).',
        quantities: ['density', 'velocity', 'length', 'gravity', 'surface_tension'],
        theory: 'Produce dos grupos equivalentes a Fr⁻² = gL/v² y We⁻¹ = σ/(ρv²L), explicando el paso entre ondas gravitatorias de gran longitud de onda y ondas capilares cortas.'
    },
    {
        id: 'centrifugal_pump',
        title: 'Turbomáquinas hidráulicas (leyes de afinidad)',
        description: 'Comportamiento adimensional de bombas centrífugas en función de ρ, ω, L, caudal Q, energía específica gH y potencia P.',
        quantities: ['density', 'angular_velocity', 'length', 'volumetric_flow', 'specific_energy', 'power'],
        theory: 'Con 6 variables y rango 3 se obtienen exactamente los tres coeficientes adimensionales de afinidad: caudal C_Q = Q/(ωL³), altura C_H = gH/(ω²L²) y potencia C_P = P/(ρω³L⁵).'
    }
];

const POWER_LAW_PRESETS = [
    { id: 'pendulum', label: 'Péndulo simple: t en función de L, g', target: 'time', basis: ['length', 'gravity'] },
    { id: 'taylor', label: 'Onda de Taylor: L en función de E, ρ, t', target: 'length', basis: ['energy', 'density', 'time'] },
    { id: 'stokes', label: 'Fuerza de Stokes: F_d en función de μ, v, L', target: 'drag_force', basis: ['dynamic_viscosity', 'velocity', 'length'] },
    { id: 'inertial_drag', label: 'Arrastre inercial: F_d en función de ρ, v, L', target: 'drag_force', basis: ['density', 'velocity', 'length'] },
    { id: 'capillary_wave', label: 'Onda capilar: v en función de σ, ρ, L', target: 'velocity', basis: ['surface_tension', 'density', 'length'] }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        BASE_DIMENSIONS,
        PHYSICAL_QUANTITIES,
        QUANTITY_CANONICAL_ROLE,
        DIMENSIONLESS_NUMBERS,
        ENGINEERING_PRESETS,
        POWER_LAW_PRESETS
    };
}
