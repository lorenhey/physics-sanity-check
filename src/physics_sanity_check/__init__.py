"""Motor de verificación de plausibilidad física y pruebas metamórficas.
Physical sanity checking and metamorphic testing engine.
"""

from .core.types import Context, QuantityMetadata, PhysType, Severity
from .core.quantity import PhysQuantity
from .core.engine import RuleEngine, SanityReport

__version__ = "2.1.0"
