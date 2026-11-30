"""
Nubra WebSocket streaming module for Sauda.

This module provides WebSocket integration with Nubra's market data streaming API,
following the Sauda WebSocket proxy architecture.
"""

from .nubra_adapter import NubraWebSocketAdapter

__all__ = ["NubraWebSocketAdapter"]
