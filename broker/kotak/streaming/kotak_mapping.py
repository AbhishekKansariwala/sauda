"""
Mapping utilities for Kotak broker integration.
Provides exchange, product, and order type mappings between Sauda and Kotak formats.
"""

# Exchange code mappings
SAUDA_TO_KOTAK_EXCHANGE = {
    "NSE": "nse_cm",
    "nse": "nse_cm",
    "BSE": "bse_cm",
    "bse": "bse_cm",
    "NFO": "nse_fo",
    "nfo": "nse_fo",
    "BFO": "bse_fo",
    "bfo": "bse_fo",
    "CDS": "cde_fo",
    "cds": "cde_fo",
    # The market-data feed's name for BSE currency derivatives (SFeed exchange
    # id 7, sfeed_protocol.EXCHANGE_NAME_TO_ID). "bcs-fo" matched nothing the
    # feed sends, so BCD ticks were dropped. Order-side code keeps its own map.
    "BCD": "bse_cd",
    "bcd": "bse_cd",
    "MCX": "mcx_fo",
    "mcx": "mcx_fo",
    "NSE_INDEX": "nse_cm",
    "BSE_INDEX": "bse_cm",
}

KOTAK_TO_SAUDA_EXCHANGE = {v: k for k, v in SAUDA_TO_KOTAK_EXCHANGE.items()}

# Product type mappings
SAUDA_TO_KOTAK_PRODUCT = {
    "Normal": "NRML",
    "NRML": "NRML",
    "CNC": "CNC",
    "cnc": "CNC",
    "Cash and Carry": "CNC",
    "MIS": "MIS",
    "mis": "MIS",
    "INTRADAY": "INTRADAY",
    "intraday": "INTRADAY",
    "Cover Order": "CO",
    "co": "CO",
    "CO": "CO",
    "BO": "Bracket Order",
    "Bracket Order": "Bracket Order",
    "bo": "Bracket Order",
}

KOTAK_TO_SAUDA_PRODUCT = {v: k for k, v in SAUDA_TO_KOTAK_PRODUCT.items()}

# Order type mappings
SAUDA_TO_KOTAK_ORDER_TYPE = {
    "Limit": "L",
    "L": "L",
    "l": "L",
    "MKT": "MKT",
    "mkt": "MKT",
    "Market": "MKT",
    "sl": "SL",
    "SL": "SL",
    "Stop loss limit": "SL",
    "Stop loss market": "SL-M",
    "SL-M": "SL-M",
    "sl-m": "SL-M",
    "Spread": "SP",
    "SP": "SP",
    "sp": "SP",
    "2L": "2L",
    "2l": "2L",
    "Two Leg": "2L",
    "3L": "3L",
    "3l": "3L",
    "Three leg": "3L",
}

KOTAK_TO_SAUDA_ORDER_TYPE = {v: k for k, v in SAUDA_TO_KOTAK_ORDER_TYPE.items()}


def get_kotak_exchange(sauda_exchange: str) -> str:
    """
    Convert Sauda exchange code to Kotak exchange code.
    """
    return SAUDA_TO_KOTAK_EXCHANGE.get(sauda_exchange, sauda_exchange)


def get_sauda_exchange(kotak_exchange: str) -> str:
    """
    Convert Kotak exchange code to Sauda exchange code.
    """
    return KOTAK_TO_SAUDA_EXCHANGE.get(kotak_exchange, kotak_exchange)


def get_kotak_product(sauda_product: str) -> str:
    """
    Convert Sauda product type to Kotak product type.
    """
    return SAUDA_TO_KOTAK_PRODUCT.get(sauda_product, sauda_product)


def get_sauda_product(kotak_product: str) -> str:
    """
    Convert Kotak product type to Sauda product type.
    """
    return KOTAK_TO_SAUDA_PRODUCT.get(kotak_product, kotak_product)


def get_kotak_order_type(sauda_order_type: str) -> str:
    """
    Convert Sauda order type to Kotak order type.
    """
    return SAUDA_TO_KOTAK_ORDER_TYPE.get(sauda_order_type, sauda_order_type)


def get_sauda_order_type(kotak_order_type: str) -> str:
    """
    Convert Kotak order type to Sauda order type.
    """
    return KOTAK_TO_SAUDA_ORDER_TYPE.get(kotak_order_type, kotak_order_type)
