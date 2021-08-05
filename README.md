# physics-sanity-check

[![Version](https://img.shields.io/badge/version-2.1.0-blue?style=flat-square)](https://github.com/lorenhey/physics-sanity-check)
[![Python](https://img.shields.io/badge/python->=3.12-blue?style=flat-square&logo=python)](https://www.python.org/)
[![License](https://img.shields.io/badge/license-CC0%201.0-lightgrey?style=flat-square)](LICENSE)

[Español](#español) · [English](#english)

---

## Español

> *El cálculo terminó y produjo un número. ¿Ese número tiene sentido físico?*
> **"Dimensionalmente correcto" no significa "físicamente razonable".**

`physics-sanity-check` detecta resultados físicamente sospechosos o absurdos que superan sin problemas una validación matemática y dimensional convencional.

Probá el auditor interactivo en tu navegador:
### Visión y Problemática

Un cálculo puede ser dimensionalmente impecable, numéricamente estable y, sin embargo, describir un absurdo físico:

- Una eficiencia de máquina del $138\%$ ($\eta > 1$).
- Una presión absoluta negativa (ej. $-25 \text{ kPa}$ absolutos por confundir vacío manométrico).
- Un número de Mach de $0.82$ evaluado bajo un modelo etiquetado como `incompressible` ($Ma > 0.3$).
- Una velocidad de escape de la Tierra calculada en $11.2 \text{ m/s}$ (el clásico error de factor $1000$ al confundir $\text{km/s}$ con $\text{m/s}$).
- Un perno de acero con una tensión de tracción de $450 \text{ GPa}$ (superando la resistencia cohesiva teórica de los enlaces atómicos de Griffith).

`physics-sanity-check` actúa como un auditor semántico de plausibilidad física, razonando sobre escalas naturales, regímenes, condiciones de aplicabilidad y leyes de conservación.

### Características Principales

- **Auditor Web Interactivo (Zero-Backend)**: Suite SPA para navegador en HTML5, CSS3, JavaScript y KaTeX con selector de idioma `ES / EN`.
- **Motor de Reglas de Plausibilidad Extensible**:
  - *Límites Absolutos*: Eficiencia ($0 \le \eta \le 1$), temperatura absoluta ($T \ge 0 \text{ K}$), presión absoluta ($p_{abs} \ge 0 \text{ Pa}$), velocidad relativista ($v < c$).
  - *Límites de Régimen*: Hipótesis incompresible ($Ma \le 0.3$), velocidades en tuberías industriales (riesgo de erosión, golpe de ariete o sedimentación).
  - *Límites de Material*: Tensiones máximas admisibles frente al límite teórico de Griffith ($\sim E/10$).
- **Chequeo de Órdenes de Magnitud ($OOM$)**: Comparación logarítmica $\log_{10}(Q / Q_{ref})$ contra una biblioteca curada de escalas de la naturaleza con diagnóstico de causas probables (factores $10^3$, prefijos métricos, etc.).
- **Visualizador en Escala Logarítmica**: Gráfico interactivo que sitúa el resultado del usuario en relación con las escalas del universo y de la ingeniería de planta.
- **Metamorphic Probing Lab**: Aplica perturbaciones unitarias a las funciones de cálculo (ej. $\text{m} \rightarrow \text{mm}$) y verifica si la salida conserva su invariancia física, detectando constantes con unidades implícitas hardcodeadas.
- **Terminal Web CLI**: Emulador interactivo para ejecutar comandos nativos de `psc` en el navegador.

### Instalación Local

Gestionado con [`uv`](https://docs.astral.sh/uv/):

```bash
# Clonar repositorio
git clone https://github.com/lorenhey/physics-sanity-check.git
cd physics-sanity-check

# Sincronizar dependencias
uv sync
```

### Uso de la Línea de Comandos (CLI)

#### 1. Auditar un Caso YAML

```bash
uv run psc check examples/case1.yaml
```

Salida:

```text
+---------------------- WARNING - OOM-CHECK-001 ----------------------+
| Value for earth_escape_velocity (11.2 m/s) is ~10^-3 times the      |
| reference scale for earth (11186.0 m/s).                            |
|                                                                     |
| Possible causes:                                                    |
| - Wrong units (e.g. m/s vs km/s or mm vs m)                         |
| - Factor of 1000 error                                              |
| - Model assumptions heavily violated                                |
+---------------------------------------------------------------------+
```

#### 2. Metamorphic Probing de Modelos

```bash
uv run psc probe examples/model.py fake_gravity_model examples/case1.yaml
```

### Tests y Validación

```bash
uv run pytest
```

### Licencia

Dedicado al dominio público bajo [CC0 1.0 Universal](LICENSE). Consultá `LICENSE` para más detalles.


---

## English

> *The calculation finished and produced a number. Does that number make physical sense?*
> **"Dimensionally correct" does not mean "physically reasonable".**

`physics-sanity-check` detects physically suspicious or absurd results that easily pass conventional mathematical and dimensional validation.

Try the interactive inspector in your browser:
### Overview and Motivation

A calculation can be dimensionally exact, numerically stable, and yet describe a physical impossibility:

- A machine efficiency of $138\%$ ($\eta > 1$).
- A negative absolute pressure (e.g., $-25 \text{ kPa}$ absolute caused by confusing gauge vacuum with absolute pressure).
- A Mach number of $0.82$ evaluated under a model tagged as `incompressible` ($Ma > 0.3$).
- Earth's escape velocity computed as $11.2 \text{ m/s}$ (the classic factor-of-$1000$ error confusing $\text{km/s}$ with $\text{m/s}$).
- A steel bolt with a tensile stress of $450 \text{ GPa}$ (exceeding Griffith's theoretical cohesive strength of atomic bonds).

`physics-sanity-check` acts as a semantic auditor of physical plausibility, reasoning over natural reference scales, flow regimes, model assumptions, and conservation laws.

### Key Features

- **Interactive Web Auditor (Zero-Backend)**: Browser SPA built with HTML5, CSS3, JavaScript, and KaTeX with an `ES / EN` language switch.
- **Extensible Plausibility Rule Engine**:
  - *Absolute Bounds*: Efficiency ($0 \le \eta \le 1$), absolute temperature ($T \ge 0 \text{ K}$), absolute pressure ($p_{abs} \ge 0 \text{ Pa}$), relativistic speed limit ($v < c$).
  - *Regime Bounds*: Incompressible flow assumption ($Ma \le 0.3$), industrial pipe velocities (erosion, water hammer, or sedimentation risk).
  - *Material Bounds*: Mechanical stress limits against Griffith's theoretical cohesive strength ($\sim E/10$).
- **Order-of-Magnitude ($OOM$) Checks**: Logarithmic comparison $\log_{10}(Q / Q_{ref})$ against a curated library of physical reference scales, diagnosing probable causes (factors of $10^3$, metric prefixes, etc.).
- **Logarithmic Scale Visualizer**: Interactive chart placing the user's result relative to natural and plant-engineering reference scales.
- **Metamorphic Probing Lab**: Applies unit perturbations to calculation functions (e.g., $\text{m} \rightarrow \text{mm}$) and verifies whether the output preserves physical invariance, catching hardcoded constants with implicit units.
- **Web CLI Terminal**: Interactive emulator to run native `psc` commands directly in the browser.

### Local Installation

Managed with [`uv`](https://docs.astral.sh/uv/):

```bash
# Clone repository
git clone https://github.com/lorenhey/physics-sanity-check.git
cd physics-sanity-check

# Sync dependencies
uv sync
```

### Command-Line Interface (CLI) Usage

#### 1. Audit a YAML Case

```bash
uv run psc check examples/case1.yaml
```

Output:

```text
+---------------------- WARNING - OOM-CHECK-001 ----------------------+
| Value for earth_escape_velocity (11.2 m/s) is ~10^-3 times the      |
| reference scale for earth (11186.0 m/s).                            |
|                                                                     |
| Possible causes:                                                    |
| - Wrong units (e.g. m/s vs km/s or mm vs m)                         |
| - Factor of 1000 error                                              |
| - Model assumptions heavily violated                                |
+---------------------------------------------------------------------+
```

#### 2. Metamorphic Probing of Models

```bash
uv run psc probe examples/model.py fake_gravity_model examples/case1.yaml
```

### Tests and Validation

```bash
uv run pytest
```

### License

Dedicated to the public domain under [CC0 1.0 Universal](LICENSE). See `LICENSE` for details.

