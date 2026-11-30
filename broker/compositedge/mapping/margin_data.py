# Mapping Sauda API Request https://github.com/AbhishekKansariwala/sauda
# Compositedge does not provide Margin Calculator API

from utils.logging import get_logger

logger = get_logger(__name__)


def transform_margin_positions(positions):
    """
    Transform Sauda margin position format to broker format.

    Note: Compositedge does not provide a margin calculator API.

    Args:
        positions: List of positions in Sauda format

    Raises:
        NotImplementedError: Compositedge does not support margin calculator API
    """
    raise NotImplementedError("Compositedge does not support margin calculator API")


def parse_margin_response(response_data):
    """
    Parse broker margin calculator response to Sauda standard format.

    Note: Compositedge does not provide a margin calculator API.

    Args:
        response_data: Raw response from broker margin calculator API

    Raises:
        NotImplementedError: Compositedge does not support margin calculator API
    """
    raise NotImplementedError("Compositedge does not support margin calculator API")
