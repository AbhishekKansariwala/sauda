"""
Zerodha WebSocket streaming module for Sauda.

This module provides WebSocket integration with Zerodha's market data streaming API,
following the Sauda WebSocket proxy architecture.
"""

from .zerodha_adapter import ZerodhaWebSocketAdapter

__all__ = ["ZerodhaWebSocketAdapter"]
