"""Interfaz de línea de comandos para physics-sanity-check.
Command-line interface for physics-sanity-check.
"""

import importlib.util
from pathlib import Path

import typer
from rich.console import Console
from rich.panel import Panel
from rich.table import Table

from .core.engine import RuleEngine
from .core.metamorphic import UnitRoundtripTest, run_metamorphic_suite
from .core.types import Severity
from .rules.common import AbsoluteTemperaturePositivityRule, EfficiencyBoundsRule
from .rules.fluid import AbsolutePressurePositivityRule, LowMachIncompressibleRule
from .rules.order_of_magnitude import OrderOfMagnitudeRule
from .utils import load_case_from_yaml

app = typer.Typer(
    help="CLI de verificación de plausibilidad física / Physics Sanity Check CLI"
)
console = Console()


def get_engine() -> RuleEngine:
    engine = RuleEngine()
    engine.register_rule(EfficiencyBoundsRule())
    engine.register_rule(AbsoluteTemperaturePositivityRule())
    engine.register_rule(OrderOfMagnitudeRule())
    engine.register_rule(LowMachIncompressibleRule())
    engine.register_rule(AbsolutePressurePositivityRule())
    return engine


@app.command()
def check(
    case_file: str = typer.Argument(
        ...,
        help="Ruta al archivo YAML del caso / Path to the YAML case file.",
    ),
    fail_on: str = typer.Option(
        "FAIL",
        help="Severidad mínima para fallar (PASS, INFO, SUSPICIOUS, WARNING, FAIL) / Minimum severity to fail on.",
    ),
):
    """
    Ejecuta verificaciones de plausibilidad física sobre un caso YAML / Run sanity checks against a case defined in a YAML file.
    """
    console.print(f"[bold blue]Cargando caso / Loading case: {case_file}...[/bold blue]")
    try:
        ctx, quantities = load_case_from_yaml(case_file)
    except Exception as e:
        console.print(f"[bold red]Error al cargar caso / Error loading case: {e}[/bold red]")
        raise typer.Exit(code=1)

    engine = get_engine()
    report = engine.check(ctx, quantities)

    summary = report.summary()

    # Detail Panel
    for res in report.results:
        color = "green"
        if res.severity == Severity.INFO:
            color = "blue"
        elif res.severity == Severity.SUSPICIOUS:
            color = "yellow"
        elif res.severity == Severity.WARNING:
            color = "orange3"
        elif res.severity == Severity.FAIL:
            color = "red"

        if res.severity != Severity.PASS:
            panel = Panel(
                f"{res.message}\n\n[bold]Causas posibles / Possible causes:[/bold]\n- "
                + "\n- ".join(res.possible_causes)
                if res.possible_causes
                else res.message,
                title=f"[{color}]{res.severity.value} - {res.rule_id}[/{color}]",
                border_style=color,
            )
            console.print(panel)

    # Summary Table
    table = Table(title="Resumen de Plausibilidad / Sanity Check Summary")
    table.add_column("Severidad / Severity", justify="left", style="cyan", no_wrap=True)
    table.add_column("Cantidad / Count", justify="right", style="magenta")

    for sev, count in summary.items():
        if count > 0:
            table.add_row(sev.value, str(count))

    console.print(table)

    fail_sev = Severity(fail_on.upper())
    # Extremely simple threshold check for CI
    # If fail_on is WARNING, FAIL and WARNING cause exit code 1
    levels = [
        Severity.PASS,
        Severity.INFO,
        Severity.SUSPICIOUS,
        Severity.WARNING,
        Severity.FAIL,
    ]
    fail_idx = levels.index(fail_sev)

    has_failed = False
    for res in report.results:
        if levels.index(res.severity) >= fail_idx:
            has_failed = True
            break

    if has_failed:
        console.print(
            f"[bold red]Verificación fallida: un resultado alcanzó o superó el umbral {fail_on} / "
            f"Check failed because a result met or exceeded the {fail_on} threshold.[/bold red]"
        )
        raise typer.Exit(code=1)


@app.command()
def probe(
    model_file: str = typer.Argument(
        ...,
        help="Archivo Python con el modelo / Python file containing the model function.",
    ),
    function_name: str = typer.Argument(
        ...,
        help="Nombre de la función a evaluar / Name of the model function to probe.",
    ),
    config_file: str = typer.Argument(
        ...,
        help="Archivo YAML con entradas base / YAML file with base input quantities.",
    ),
):
    """
    Ejecuta pruebas metamórficas sobre una función de modelo / Run metamorphic probing on a model function.
    """
    console.print(
        f"[bold blue]Evaluando / Probing {function_name} en/in {model_file}...[/bold blue]"
    )

    # Load function
    spec = importlib.util.spec_from_file_location("probe_module", model_file)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    model_func = getattr(module, function_name)

    # Load base inputs
    ctx, quantities = load_case_from_yaml(config_file)

    # Run tests
    # Default to changing all inputs that have 'm' to 'mm', 'kg' to 'g', etc.
    target_units = {}
    for name, q in quantities.items():
        if str(q.dimensionality) == "[length]":
            target_units[name] = "mm" if q.unit == "meter" else "m"

    tests = [UnitRoundtripTest(target_units=target_units)]

    results = run_metamorphic_suite(model_func, quantities, tests)

    for res in results:
        color = "green" if res.severity == Severity.PASS else "red"
        console.print(f"[{color}]{res.severity.value}[/{color}] - {res.message}")


if __name__ == "__main__":
    app()
