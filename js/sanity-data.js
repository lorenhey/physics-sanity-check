/**
 * physics-sanity-check - Base de datos de escalas de referencia,
 * reglas de plausibilidad física y casos de estudio de ingeniería (ES / EN).
 */

const REFERENCE_SCALES = {
    astrophysics: {
        name: "Astrofísica y Mecánica Celeste",
        name_en: "Astrophysics and Celestial Mechanics",
        scales: {
            earth_radius: { value: 6371000, unit: "m", desc: "Radio medio de la Tierra", desc_en: "Mean radius of Earth", source: "NASA" },
            earth_mass: { value: 5.972e24, unit: "kg", desc: "Masa de la Tierra", desc_en: "Mass of Earth", source: "NASA" },
            earth_escape_velocity: { value: 11186, unit: "m/s", desc: "Velocidad de escape superficial de la Tierra", desc_en: "Surface escape velocity of Earth", source: "NASA" },
            earth_orbital_velocity: { value: 29780, unit: "m/s", desc: "Velocidad orbital media de la Tierra alrededor del Sol", desc_en: "Mean orbital velocity of Earth around the Sun", source: "NASA" },
            sun_mass: { value: 1.989e30, unit: "kg", desc: "Masa del Sol", desc_en: "Mass of the Sun", source: "IAU" },
            speed_of_light: { value: 299792458, unit: "m/s", desc: "Velocidad de la luz en el vacío (constante c)", desc_en: "Speed of light in vacuum (constant c)", source: "CODATA" }
        }
    },
    human: {
        name: "Escala Humana y Biomecánica",
        name_en: "Human Scale and Biomechanics",
        scales: {
            walking_speed: { value: 1.4, unit: "m/s", desc: "Velocidad media de marcha humana (~5 km/h)", desc_en: "Average human walking speed (~5 km/h)", source: "Biomecánica", source_en: "Biomechanics" },
            running_speed: { value: 6.0, unit: "m/s", desc: "Velocidad media de carrera humana (~21 km/h)", desc_en: "Average human running speed (~21 km/h)", source: "Biomecánica", source_en: "Biomechanics" },
            human_mass: { value: 75.0, unit: "kg", desc: "Masa media corporal humana adulta", desc_en: "Average adult human body mass", source: "OMS", source_en: "WHO" },
            human_height: { value: 1.75, unit: "m", desc: "Estatura media humana adulta", desc_en: "Average adult human height", source: "OMS", source_en: "WHO" },
            room_temperature: { value: 293.15, unit: "K", desc: "Temperatura ambiente de confort (20 °C)", desc_en: "Comfortable room temperature (20 °C)", valid_range: [288, 298], source: "ISO 7730" },
            body_temperature: { value: 310.15, unit: "K", desc: "Temperatura corporal interna (37 °C)", desc_en: "Core human body temperature (37 °C)", valid_range: [308, 313], source: "Fisiología", source_en: "Physiology" }
        }
    },
    fluids: {
        name: "Mecánica de Fluidos e Hidráulica Industrial",
        name_en: "Fluid Mechanics and Industrial Hydraulics",
        scales: {
            water_density: { value: 1000.0, unit: "kg/m^3", desc: "Densidad del agua líquida a 4 °C y 1 atm", desc_en: "Liquid water density at 4 °C and 1 atm", source: "NIST" },
            air_density: { value: 1.204, unit: "kg/m^3", desc: "Densidad del aire a 20 °C y 101.3 kPa", desc_en: "Air density at 20 °C and 101.3 kPa", source: "NIST" },
            atmospheric_pressure: { value: 101325.0, unit: "Pa", desc: "Presión atmosférica estándar a nivel del mar (1 atm)", desc_en: "Standard sea-level atmospheric pressure (1 atm)", source: "ISO 2533" },
            sound_speed_air: { value: 343.2, unit: "m/s", desc: "Velocidad del sonido en aire seco a 20 °C", desc_en: "Speed of sound in dry air at 20 °C", source: "ISO 9613" },
            sound_speed_water: { value: 1482.0, unit: "m/s", desc: "Velocidad del sonido en agua dulce a 20 °C", desc_en: "Speed of sound in fresh water at 20 °C", source: "NIST" },
            water_viscosity: { value: 0.001002, unit: "Pa*s", desc: "Viscosidad dinámica del agua a 20 °C (~1 cP)", desc_en: "Dynamic viscosity of water at 20 °C (~1 cP)", source: "NIST" },
            pipe_water_velocity: { value: 2.0, unit: "m/s", desc: "Velocidad económica/recomendada en tuberías de impulsión", desc_en: "Recommended discharge velocity in water piping", valid_range: [0.8, 3.5], source: "Diseño Boxmark / ANSI/HI", source_en: "Plant Standard / ANSI/HI" },
            compressed_air_velocity: { value: 10.0, unit: "m/s", desc: "Velocidad recomendada en redes de aire comprimido", desc_en: "Recommended velocity in compressed air headers", valid_range: [6.0, 15.0], source: "ISO 8573" }
        }
    },
    materials: {
        name: "Ciencia de Materiales y Resistencia Mecánica",
        name_en: "Materials Science and Mechanical Strength",
        scales: {
            steel_elastic_modulus: { value: 210e9, unit: "Pa", desc: "Módulo de Young del acero estructural (210 GPa)", desc_en: "Young's modulus of structural steel (210 GPa)", source: "ASTM A36" },
            steel_yield_strength: { value: 250e6, unit: "Pa", desc: "Límite elástico nominal acero A36 (250 MPa)", desc_en: "Nominal yield strength of A36 steel (250 MPa)", source: "ASTM" },
            aluminum_modulus: { value: 70e9, unit: "Pa", desc: "Módulo de Young de aleaciones de aluminio (70 GPa)", desc_en: "Young's modulus of aluminum alloys (70 GPa)", source: "ASM" },
            copper_density: { value: 8960.0, unit: "kg/m^3", desc: "Densidad del cobre electrolítico", desc_en: "Density of electrolytic copper", source: "ASM" },
            steel_density: { value: 7850.0, unit: "kg/m^3", desc: "Densidad del acero al carbono", desc_en: "Density of carbon steel", source: "ASM" }
        }
    },
    thermodynamics: {
        name: "Termodinámica y Transferencia de Calor",
        name_en: "Thermodynamics and Heat Transfer",
        scales: {
            water_heat_capacity: { value: 4184.0, unit: "J/(kg*K)", desc: "Calor específico del agua líquida (1 cal/g·K)", desc_en: "Specific heat capacity of liquid water (1 cal/g·K)", source: "NIST" },
            air_heat_capacity: { value: 1005.0, unit: "J/(kg*K)", desc: "Calor específico del aire a presión constante cp", desc_en: "Specific heat capacity of air at constant pressure cp", source: "NIST" },
            stefan_boltzmann: { value: 5.670374e-8, unit: "W/(m^2*K^4)", desc: "Constante de radiación de Stefan-Boltzmann", desc_en: "Stefan-Boltzmann radiation constant", source: "CODATA" },
            copper_conductivity: { value: 401.0, unit: "W/(m*K)", desc: "Conductividad térmica del cobre puro", desc_en: "Thermal conductivity of pure copper", source: "NIST" },
            water_conductivity: { value: 0.606, unit: "W/(m*K)", desc: "Conductividad térmica del agua a 20 °C", desc_en: "Thermal conductivity of water at 20 °C", source: "NIST" }
        }
    }
};

const SANITY_RULES_CATALOG = [
    {
        id: "COMMON-EFFICIENCY-BOUNDS",
        name: "Límites Físicos de Rendimiento y Eficiencia",
        name_en: "Physical Efficiency Bounds",
        domain: "Termodinámica / Máquinas",
        domain_en: "Thermodynamics / Machinery",
        severity: "FAIL",
        description: "Verifica que el rendimiento o eficiencia (η) cumpla estrictamente 0 ≤ η ≤ 1 (0% a 100%).",
        description_en: "Verifies that efficiency (η) strictly satisfies 0 ≤ η ≤ 1 (0% to 100%).",
        physicalLaw: "Primer y Segundo Principio de la Termodinámica",
        physicalLaw_en: "First and Second Laws of Thermodynamics",
        possibleCauses: [
            "Confusión entre Coeficiente de Rendimiento (COP > 1 en bombas de calor/refrigeración) y eficiencia térmica (η ≤ 1)",
            "Ingreso del porcentaje en lugar de la fracción adimensional (ej. 85 en vez de 0.85)",
            "Inversión entre potencia absorbida y potencia útil en la fórmula"
        ],
        possibleCauses_en: [
            "Confusing Coefficient of Performance (COP > 1 in heat pumps/chillers) with thermal efficiency (η ≤ 1)",
            "Entering percentage instead of dimensionless ratio (e.g. 85 instead of 0.85)",
            "Swapping input power and useful output power in the ratio"
        ]
    },
    {
        id: "COMMON-ABS-TEMP-POSITIVITY",
        name: "Positividad de Temperatura Absoluta",
        name_en: "Absolute Temperature Positivity",
        domain: "Termodinámica",
        domain_en: "Thermodynamics",
        severity: "FAIL",
        description: "Verifica que toda temperatura termodinámica absoluta sea estrictamente T ≥ 0 K.",
        description_en: "Verifies that every absolute thermodynamic temperature satisfies T ≥ 0 K.",
        physicalLaw: "Tercer Principio de la Termodinámica / Cero Absoluto",
        physicalLaw_en: "Third Law of Thermodynamics / Absolute Zero",
        possibleCauses: [
            "Uso de escala relativa Celsius (°C) o Fahrenheit (°F) en fórmulas que exigen escala absoluta (K o R)",
            "Error de signo algebraico en un balance entálpico o de calor sensible"
        ],
        possibleCauses_en: [
            "Using relative Celsius (°C) or Fahrenheit (°F) scales in equations requiring absolute temperature (K or R)",
            "Algebraic sign error in an enthalpy or sensible-heat balance"
        ]
    },
    {
        id: "FLUID-ABS-PRESSURE-POSITIVITY",
        name: "Positividad de Presión Absoluta",
        name_en: "Absolute Pressure Positivity",
        domain: "Mecánica de Fluidos",
        domain_en: "Fluid Mechanics",
        severity: "FAIL",
        description: "Verifica que la presión absoluta cumpla p_abs ≥ 0 Pa (el vacío perfecto es 0 Pa absolutos).",
        description_en: "Verifies that absolute pressure satisfies p_abs ≥ 0 Pa (perfect vacuum is 0 Pa absolute).",
        physicalLaw: "Cinética Molecular de Fluidos / Mecánica de Medios Continuos",
        physicalLaw_en: "Kinetic Theory of Fluids / Continuum Mechanics",
        possibleCauses: [
            "Confusión entre presión manométrica relativa (que sí puede ser negativa en vacío) y presión absoluta (p_abs = p_atm + p_man)",
            "Divergencia numérica en simulaciones CFD o solvers de redes de tuberías",
            "Cavitación extrema no capturada por el modelo físico"
        ],
        possibleCauses_en: [
            "Confusing relative gauge pressure (which can be negative under vacuum) with absolute pressure (p_abs = p_atm + p_gauge)",
            "Numerical divergence in CFD simulations or pipe-network solvers",
            "Severe cavitation not captured by the physical model"
        ]
    },
    {
        id: "FLUID-INCOMPRESSIBLE-MACH",
        name: "Límite de Régimen Incompresible (Mach)",
        name_en: "Incompressible Flow Regime Limit (Mach)",
        domain: "Aerodinámica / Flujo de Gases",
        domain_en: "Aerodynamics / Gas Flow",
        severity: "WARNING",
        description: "Comprueba si el número de Mach (Ma = v / c) supera el umbral de incompresibilidad (Ma > 0.3).",
        description_en: "Checks whether the Mach number (Ma = v / c) exceeds the incompressible threshold (Ma > 0.3).",
        physicalLaw: "Ecuaciones de Navier-Stokes Compresibles vs Incompresibles",
        physicalLaw_en: "Compressible vs. Incompressible Navier-Stokes Equations",
        possibleCauses: [
            "Uso indebido de ecuaciones incompresibles (Bernoulli, Darcy-Weisbach convencional) en régimen transónico o supersónico",
            "Velocidad del sonido del medio calculada erróneamente o subestimada",
            "Ignorar la variación de densidad (Δρ/ρ > 5%) provocada por el gradiente de presión"
        ],
        possibleCauses_en: [
            "Applying incompressible equations (Bernoulli, standard Darcy-Weisbach) in transonic or supersonic regimes",
            "Underestimated or miscalculated speed of sound for the medium",
            "Ignoring density variations (Δρ/ρ > 5%) induced by pressure gradients"
        ]
    },
    {
        id: "RELATIVISTIC-LIGHT-SPEED-LIMIT",
        name: "Límite de Velocidad Superlumínica",
        name_en: "Superluminal Speed Limit",
        domain: "Cinemática / Relatividad",
        domain_en: "Kinematics / Relativity",
        severity: "FAIL",
        description: "Verifica que la velocidad de cualquier partícula o flujo con masa cumpla v < c (299.792 km/s).",
        description_en: "Verifies that the speed of any massive particle or flow satisfies v < c (299,792 km/s).",
        physicalLaw: "Relatividad Especial de Einstein / Causalidad Relativista",
        physicalLaw_en: "Einstein's Special Relativity / Relativistic Causality",
        possibleCauses: [
            "Aplicación de mecánica clásica newtoniana en regímenes donde el factor de Lorentz γ es dominante",
            "Error de escala de tiempo o longitud produciendo velocidades hiperbólicas ficticias"
        ],
        possibleCauses_en: [
            "Applying classical Newtonian mechanics in regimes where the Lorentz factor γ dominates",
            "Time or length scaling error producing unphysical velocities"
        ]
    },
    {
        id: "INDUSTRIAL-PIPE-VELOCITY",
        name: "Límites de Velocidad en Tuberías Industriales",
        name_en: "Industrial Pipe Velocity Limits",
        domain: "Hidráulica de Planta / Piping",
        domain_en: "Plant Hydraulics / Piping",
        severity: "WARNING",
        description: "Detecta velocidades excesivas en conductos (agua: > 3.5 m/s en impulsión, > 1.5 m/s en succión) o excesivamente bajas (< 0.6 m/s con riesgo de sedimentación).",
        description_en: "Flags excessive liquid pipe velocities (water: > 3.5 m/s discharge, > 1.5 m/s suction) or overly low velocities (< 0.6 m/s sedimentation risk).",
        physicalLaw: "Normas de Ingeniería de Procesos (ANSI/HI, Hydraulic Institute, Criterio Boxmark)",
        physicalLaw_en: "Process Engineering Standards (ANSI/HI, Hydraulic Institute)",
        possibleCauses: [
            "Subdimensionamiento del diámetro interior de tubería (D)",
            "Caudal volumétrico (Q) expresado en m³/h en lugar de m³/s",
            "Riesgo inminente de golpe de ariete severo, cavitación y erosión prematura de codos y válvulas"
        ],
        possibleCauses_en: [
            "Undersized internal pipe diameter (D)",
            "Volumetric flow rate (Q) entered in m³/h instead of m³/s",
            "High risk of destructive water hammer, cavitation, and premature erosion of elbows and valves"
        ]
    },
    {
        id: "STRUCTURAL-THEORETICAL-STRENGTH",
        name: "Límite Teórico de Resistencia Mecánica",
        name_en: "Theoretical Cohesive Strength Limit",
        domain: "Ciencia de Materiales / Estructuras",
        domain_en: "Materials Science / Structures",
        severity: "FAIL",
        description: "Verifica que las tensiones mecánicas no excedan el límite cohesivo teórico de Griffith (~E/10).",
        description_en: "Verifies that mechanical stresses do not exceed Griffith's theoretical cohesive strength (~E/10).",
        physicalLaw: "Física del Estado Sólido / Cohesión Interatómica",
        physicalLaw_en: "Solid-State Physics / Interatomic Cohesion",
        possibleCauses: [
            "Confusión de unidades de presión/tensión (ej. Pa en vez de MPa o bar en vez de N/mm²)",
            "Singularidad por concentración de tensiones con radio de entalle nulo en análisis por elementos finitos (FEA)"
        ],
        possibleCauses_en: [
            "Pressure/stress unit confusion (e.g. Pa instead of MPa, or bar instead of N/mm²)",
            "Stress singularity at a sharp re-entrant corner in Finite Element Analysis (FEA)"
        ]
    },
    {
        id: "RADIATION-STEFAN-BOLTZMANN-LIMIT",
        name: "Límite de Radiación de Cuerpo Negro",
        name_en: "Blackbody Radiation Limit",
        domain: "Transferencia de Calor",
        domain_en: "Heat Transfer",
        severity: "FAIL",
        description: "Verifica que el flujo radiante térmico superficial no supere el cuerpo negro ideal: q\" ≤ σ·T^4.",
        description_en: "Verifies that surface thermal radiative flux does not exceed an ideal blackbody: q\" ≤ σ·T^4.",
        physicalLaw: "Ley de Radiación de Planck / Stefan-Boltzmann",
        physicalLaw_en: "Planck Radiation Law / Stefan-Boltzmann Law",
        possibleCauses: [
            "Emisividad mayor a 1 ingresada por error",
            "Temperatura de superficie evaluada en grados Celsius en lugar de Kelvin absoluto"
        ],
        possibleCauses_en: [
            "Emissivity greater than 1 entered by mistake",
            "Surface temperature evaluated in degrees Celsius instead of absolute Kelvin"
        ]
    },
    {
        id: "OOM-CHECK-001",
        name: "Desviación de Orden de Magnitud (OOM)",
        name_en: "Order-of-Magnitude Deviation (OOM)",
        domain: "Metrología y Órdenes de Escala",
        domain_en: "Metrology and Reference Scales",
        severity: "SUSPICIOUS",
        description: "Detecta discrepancias de factor 10^2 o 10^3 respecto a las escalas de referencia del sistema físico.",
        description_en: "Detects factor-of-10^2 or 10^3 discrepancies against reference scales of the physical system.",
        physicalLaw: "Coherencia Dimensional y Consistencia de Órdenes de Magnitud",
        physicalLaw_en: "Dimensional Coherence and Order-of-Magnitude Consistency",
        possibleCauses: [
            "Error clásico de prefijo métrico (km vs m, mm vs m, kW vs W, kPa vs Pa, ton vs kg)",
            "Confusión entre unidades anglosajonas e internacionales (libras vs kg, psi vs bar, galones vs litros)",
            "Suposición física completamente fuera del orden natural del fenómeno"
        ],
        possibleCauses_en: [
            "Classic metric prefix error (km vs m, mm vs m, kW vs W, kPa vs Pa, ton vs kg)",
            "Confusion between imperial and SI units (lb vs kg, psi vs bar, gal vs L)",
            "Physical assumption completely outside the natural scale of the phenomenon"
        ]
    }
];

const CURATED_SANITY_CASES = [
    {
        id: "case_efficiency_pump",
        title: "Bomba Centrífuga con Rendimiento Imposible",
        title_en: "Centrifugal Pump with Impossible Efficiency",
        domain: "thermodynamics",
        system: "industrial_pump",
        model: "steady_flow",
        description: "Una memoria de cálculo reporta una bomba de alimentación con potencia hidráulica mayor que la potencia al freno del motor.",
        description_en: "A calculation sheet reports a feed pump delivering more hydraulic power than the shaft power supplied by its motor.",
        quantities: [
            { name: "shaft_power", value: 15.0, unit: "kW", phys_type: "generic", desc: "Potencia mecánica suministrada al eje", desc_en: "Mechanical power supplied to the shaft" },
            { name: "hydraulic_power", value: 20.7, unit: "kW", phys_type: "generic", desc: "Potencia transmitida al fluido (Q·Δp)", desc_en: "Power delivered to the fluid (Q·Δp)" },
            { name: "pump_efficiency", value: 1.38, unit: "", phys_type: "efficiency", is_absolute: true, desc: "Eficiencia de bombeo calculada", desc_en: "Calculated pump efficiency" }
        ],
        expectedAlerts: ["COMMON-EFFICIENCY-BOUNDS"],
        diagnosis: "El rendimiento η = 1.38 (138%) viola el Primer Principio de la Termodinámica. Una máquina no puede entregar más energía útil de la que absorbe. Causa usual: inversión de términos (P_eje / P_hidr en vez de P_hidr / P_eje) o confusión con COP.",
        diagnosis_en: "An efficiency of η = 1.38 (138%) violates the First Law of Thermodynamics. A machine cannot deliver more useful energy than it absorbs. Usual cause: inverted ratio (P_shaft / P_hyd instead of P_hyd / P_shaft) or confusion with COP."
    },
    {
        id: "case_negative_pressure",
        title: "Línea de Succión con Presión Absoluta Negativa",
        title_en: "Suction Line with Negative Absolute Pressure",
        domain: "fluid_mechanics",
        system: "piping_network",
        model: "incompressible",
        description: "Un solver de pérdidas de carga calcula una presión de -25 kPa en la brida de aspiración de una bomba.",
        description_en: "A head-loss solver reports a pressure of -25 kPa at the suction flange of a pump.",
        quantities: [
            { name: "suction_pressure", value: -25000.0, unit: "Pa", phys_type: "absolute_pressure", is_absolute: true, desc: "Presión absoluta de succión", desc_en: "Absolute suction pressure" },
            { name: "fluid_velocity", value: 1.8, unit: "m/s", phys_type: "generic", desc: "Velocidad del agua en la tubería", desc_en: "Water velocity in the pipe" }
        ],
        expectedAlerts: ["FLUID-ABS-PRESSURE-POSITIVITY"],
        diagnosis: "Una presión absoluta de -25 kPa es físicamente imposible (el cero absoluto de presión es el vacío puro). El ingeniero calculó la presión manométrica (-25 kPa_g, es decir 25 kPa de vacío respecto a 101.3 kPa_atm, lo que equivale a 76.3 kPa absolutos), pero la etiquetó como absoluta.",
        diagnosis_en: "An absolute pressure of -25 kPa is physically impossible (0 Pa absolute is perfect vacuum). The engineer computed gauge pressure (-25 kPa_g, i.e., 25 kPa vacuum below 101.3 kPa_atm, equal to 76.3 kPa absolute) and mislabeled it as absolute."
    },
    {
        id: "case_transonic_incompressible",
        title: "Conducto de Gas con Velocidad Transónica bajo Modelo Incompresible",
        title_en: "Gas Duct at Transonic Speed under Incompressible Model",
        domain: "fluid_mechanics",
        system: "aerodynamic_duct",
        model: "incompressible",
        description: "Un análisis asume aire incompresible fluyendo a 280 m/s a través de una tobera de escape.",
        description_en: "An analysis assumes incompressible air flowing at 280 m/s through an exhaust nozzle.",
        quantities: [
            { name: "velocity", value: 280.0, unit: "m/s", phys_type: "generic", desc: "Velocidad del gas en la tobera", desc_en: "Gas velocity in the nozzle" },
            { name: "sound_speed", value: 343.0, unit: "m/s", phys_type: "generic", desc: "Velocidad local del sonido", desc_en: "Local speed of sound" },
            { name: "mach_number", value: 0.816, unit: "", phys_type: "generic", desc: "Número de Mach del flujo", desc_en: "Flow Mach number" }
        ],
        expectedAlerts: ["FLUID-INCOMPRESSIBLE-MACH"],
        diagnosis: "El número de Mach resultante Ma = 0.816 supera con creces el límite de incompresibilidad (Ma ≤ 0.3). Los efectos de compresibilidad provocarán variaciones de densidad del 35%, choques locales y bloqueo sónico, invalidando completamente las ecuaciones incompresibles utilizadas.",
        diagnosis_en: "The resulting Mach number Ma = 0.816 far exceeds the incompressible limit (Ma ≤ 0.3). Compressibility effects induce ~35% density variation, local shocks, and choking, invalidating the incompressible equations."
    },
    {
        id: "case_orbital_oom",
        title: "Velocidad de Escape Terrestre con Error de Escala",
        title_en: "Earth Escape Velocity with Scale Error",
        domain: "astrophysics",
        system: "earth",
        model: "newtonian",
        description: "Un cálculo aeroespacial reporta la velocidad de escape como 11.2 m/s.",
        description_en: "An aerospace calculation reports Earth's escape velocity as 11.2 m/s.",
        quantities: [
            { name: "earth_escape_velocity", value: 11.2, unit: "m/s", phys_type: "generic", desc: "Velocidad de escape calculada", desc_en: "Calculated escape velocity" }
        ],
        expectedAlerts: ["OOM-CHECK-001"],
        diagnosis: "La velocidad de escape de la Tierra es 11.2 km/s (11.186 m/s). El valor ingresado (11.2 m/s) es exactamente 1000 veces menor que la escala real del planeta, una velocidad menor que la de una bicicleta rápida. Típico error de factor 1000 entre km/s y m/s.",
        diagnosis_en: "Earth's escape velocity is 11.2 km/s (11,186 m/s). The entered value (11.2 m/s) is ~1000 times smaller than the planetary reference scale—slower than a fast bicycle. Classic factor-of-1000 confusion between km/s and m/s."
    },
    {
        id: "case_cryo_negative_temp",
        title: "Cálculo Criogénico con Temperatura Absoluta Negativa",
        title_en: "Cryogenic Calculation with Negative Absolute Temperature",
        domain: "thermodynamics",
        system: "cryogenic_tank",
        model: "ideal_gas",
        description: "Un termógrafo criogénico digital registra una temperatura de proceso ingresada erróneamente en Kelvin.",
        description_en: "A digital cryogenic logger records a process temperature mistakenly entered in Kelvin.",
        quantities: [
            { name: "storage_temperature", value: -196.0, unit: "K", phys_type: "absolute_temperature", is_absolute: true, desc: "Temperatura absoluta del tanque", desc_en: "Absolute tank temperature" }
        ],
        expectedAlerts: ["COMMON-ABS-TEMP-POSITIVITY"],
        diagnosis: "La temperatura absoluta no puede ser menor a 0 K. El valor -196 corresponde a -196 °C (punto de ebullición del nitrógeno líquido a 1 atm), que equivale a 77.15 K absolutos. Confundir la unidad relativa con la absoluta conduce a la división por números negativos en ecuaciones de estado.",
        diagnosis_en: "Absolute temperature cannot be below 0 K. The value -196 corresponds to -196 °C (boiling point of liquid nitrogen at 1 atm), which is 77.15 K absolute. Confusing relative and absolute scales leads to negative denominators in equations of state."
    },
    {
        id: "case_piping_erosive_velocity",
        title: "Velocidad de Tubería Erosiva en Planta de Producción",
        title_en: "Erosive Pipe Velocity in Production Plant",
        domain: "fluids",
        system: "piping_network",
        model: "industrial_standard",
        description: "En una línea de agua desmineralizada de 1 pulgada se fuerza un caudal excesivo.",
        description_en: "An excessive flow rate is forced through a 1-inch demineralized water line.",
        quantities: [
            { name: "pipe_water_velocity", value: 14.5, unit: "m/s", phys_type: "generic", desc: "Velocidad del agua en el conducto", desc_en: "Water velocity in the pipe" },
            { name: "inlet_pressure", value: 600000.0, unit: "Pa", phys_type: "absolute_pressure", is_absolute: true, desc: "Presión manométrica de impulsión", desc_en: "Discharge pressure" }
        ],
        expectedAlerts: ["INDUSTRIAL-PIPE-VELOCITY", "OOM-CHECK-001"],
        diagnosis: "Una velocidad de 14.5 m/s para agua líquida supera en más de 4 veces el límite máximo admisible de planta (3.0 - 3.5 m/s). Provocará erosión acelerada por impacto en accesorios, sobrepresión por golpe de ariete destructivo de más de 18 bar al cierre de válvulas, y caída de presión intolerable.",
        diagnosis_en: "A liquid water velocity of 14.5 m/s exceeds recommended plant limits (3.0 - 3.5 m/s) by more than 4x. It will cause accelerated fitting erosion, destructive water-hammer surges above 18 bar on valve closure, and excessive pressure drop."
    },
    {
        id: "case_superluminal",
        title: "Haz de Electrones con Velocidad Superlumínica",
        title_en: "Electron Beam with Superluminal Velocity",
        domain: "astrophysics",
        system: "particle_beam",
        model: "classical_newtonian",
        description: "Se calcula la aceleración de electrones usando la cinemática clásica E_k = 0.5·m·v².",
        description_en: "Electron acceleration is computed using classical kinematics E_k = 0.5·m·v².",
        quantities: [
            { name: "electron_velocity", value: 4.2e8, unit: "m/s", phys_type: "generic", desc: "Velocidad calculada para el electrón", desc_en: "Calculated electron velocity" }
        ],
        expectedAlerts: ["RELATIVISTIC-LIGHT-SPEED-LIMIT"],
        diagnosis: "La velocidad calculada (420.000 km/s) supera la velocidad de la luz en el vacío c = 299.792 km/s. Se utilizó cinemática no relativista clásica para electrones de alta energía donde la masa relativista y la asíntota de Lorentz γ impiden superar c.",
        diagnosis_en: "The computed speed (420,000 km/s) exceeds the speed of light in vacuum c = 299,792 km/s. Classical non-relativistic kinematics was applied to high-energy electrons where the Lorentz factor γ prevents exceeding c."
    },
    {
        id: "case_structural_overstress",
        title: "Tensión en Perno de Anclaje Excediendo la Cohesión Atómica",
        title_en: "Anchor Bolt Stress Exceeding Atomic Cohesion",
        domain: "materials",
        system: "structural_bolt",
        model: "elasticity",
        description: "Un cálculo analítico de impacto dinámico reporta una tensión de tracción de 450 GPa.",
        description_en: "An analytical dynamic-impact calculation reports a tensile stress of 450 GPa.",
        quantities: [
            { name: "tensile_stress", value: 450e9, unit: "Pa", phys_type: "generic", desc: "Tensión de tracción calculada en el perno", desc_en: "Calculated tensile stress in the bolt" },
            { name: "steel_elastic_modulus", value: 210e9, unit: "Pa", phys_type: "generic", desc: "Módulo de elasticidad del acero", desc_en: "Young's modulus of steel" }
        ],
        expectedAlerts: ["STRUCTURAL-THEORETICAL-STRENGTH", "OOM-CHECK-001"],
        diagnosis: "Una tensión de 450 GPa supera en más de dos veces el módulo elástico del acero (210 GPa) y supera por 20 veces el límite de rotura cohesiva atómica ideal (~20 GPa). El perno ya se habrá fracturado catastróficamente a ~800 MPa. Causa: confusión entre Pascales y MegaPascales (error de factor 10^6).",
        diagnosis_en: "A stress of 450 GPa is more than twice the elastic modulus of steel (210 GPa) and 20x higher than the theoretical cohesive limit (~20 GPa). The bolt would fracture around ~800 MPa. Cause: confusing Pascals with MegaPascals (factor-of-10^6 error)."
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        REFERENCE_SCALES,
        SANITY_RULES_CATALOG,
        CURATED_SANITY_CASES
    };
}
