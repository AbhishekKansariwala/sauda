"""Access to the Rust kernel bindings (`sauda_sdk._sauda_core.backtest`).

Usage inside the package:

    from ._native import native
    native.engine_version()
"""

from sauda_sdk import _sauda_core as _ext

try:
    native = _ext.backtest
except AttributeError as exc:  # an extension built before the backtest kernel existed
    raise ImportError(
        "The installed sauda native module has no backtest kernel. "
        "Reinstall sauda, or rebuild it from source with `maturin develop`."
    ) from exc

__all__ = ["native"]
