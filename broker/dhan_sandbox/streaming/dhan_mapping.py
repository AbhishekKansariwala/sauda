"""
Mapping utilities for Dhan broker integration.
Provides exchange code mappings between Sauda and Dhan formats.
"""

from typing import Dict

# Exchange code mappings
# Sauda exchange code -> Dhan exchange code
SAUDA_TO_DHAN_EXCHANGE = {
    "NSE": "NSE_EQ",
    "BSE": "BSE_EQ",
    "NFO": "NSE_FNO",
    "BFO": "BSE_FNO",
    "CDS": "NSE_CURRENCY",
    "BCD": "BSE_CURRENCY",
    "MCX": "MCX_COMM",
    "NCO": "NSE_COMM",  # NSE Commodity (undocumented but API-accepted)
    "NSE_INDEX": "IDX_I",
    "BSE_INDEX": "IDX_I",
}

# Dhan exchange code -> Sauda exchange code
DHAN_TO_SAUDA_EXCHANGE = {v: k for k, v in SAUDA_TO_DHAN_EXCHANGE.items()}


def get_dhan_exchange(sauda_exchange: str) -> str:
    """
    Convert Sauda exchange code to Dhan exchange code.

    Args:
        sauda_exchange (str): Exchange code in Sauda format

    Returns:
        str: Exchange code in Dhan format
    """
    return SAUDA_TO_DHAN_EXCHANGE.get(sauda_exchange, sauda_exchange)


def get_sauda_exchange(dhan_exchange: str) -> str:
    """
    Convert Dhan exchange code to Sauda exchange code.

    Args:
        dhan_exchange (str): Exchange code in Dhan format

    Returns:
        str: Exchange code in Sauda format
    """
    return DHAN_TO_SAUDA_EXCHANGE.get(dhan_exchange, dhan_exchange)
