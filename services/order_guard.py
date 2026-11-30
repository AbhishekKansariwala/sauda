"""Order Guard: account-level daily limits and market-session awareness.

Retail traders running automated strategies most often get hurt by a script
that keeps firing: a loop that re-enters every bar, a webhook that repeats, a
strategy that keeps averaging into a losing trade. Order Guard is a last line of
defence in front of the live broker:

* ``ORDER_GUARD_MAX_ORDERS_PER_DAY``: once this many new orders have been sent
  to the broker today (IST), further orders that would *add* exposure are
  refused. Orders that only reduce or close an existing position still go
  through, so the trader is never locked into a position.
* ``ORDER_GUARD_MAX_DAILY_LOSS``: rupees. When the day's P&L across the
  position book (realised + unrealised, as reported by the broker) is at or
  below ``-limit``, orders that add exposure are refused. Reducing orders are
  still allowed.
* ``ORDER_GUARD_SESSION_CHECK``: ``off`` (default), ``warn`` or ``block``. Uses
  the exchange calendar Sauda already keeps (holidays, special sessions,
  per-exchange timings) to flag or refuse an order sent while the exchange is
  closed. Use ``warn`` if you rely on after-market (AMO) orders.

Everything is off unless configured, it only ever *refuses* orders, never
places or cancels anything on its own, and it applies to live orders only:
sandbox (analyzer) orders are simulated and are not counted.

The decision logic is pure (:func:`evaluate`) and takes its inputs as plain
values so it can be tested without a broker, a clock or a database.
"""

from __future__ import annotations

import json
import os
import threading
from collections.abc import Callable, Iterable, Mapping
from dataclasses import dataclass, field
from datetime import UTC, date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any

from utils.logging import get_logger

logger = get_logger(__name__)

IST = timezone(timedelta(hours=5, minutes=30))

SESSION_MODES = ("off", "warn", "block")

#: Exchanges whose session is looked up in the market calendar. Orders on any
#: other exchange (for example a crypto venue) are never session-checked.
CALENDAR_EXCHANGES = frozenset(
    {"NSE", "BSE", "NFO", "BFO", "CDS", "BCD", "MCX", "NSE_INDEX", "BSE_INDEX"}
)


# --------------------------------------------------------------------------- #
# Configuration
# --------------------------------------------------------------------------- #


@dataclass(frozen=True)
class GuardConfig:
    """Limits read from the environment. Zero or ``off`` disables a check."""

    max_orders_per_day: int = 0
    max_daily_loss: float = 0.0
    session_check: str = "off"

    @property
    def enabled(self) -> bool:
        return self.max_orders_per_day > 0 or self.max_daily_loss > 0 or self.session_check != "off"

    @classmethod
    def from_env(cls, env: Mapping[str, str] | None = None) -> GuardConfig:
        env = os.environ if env is None else env

        def _int(name: str) -> int:
            raw = str(env.get(name, "") or "").strip()
            try:
                return max(0, int(float(raw))) if raw else 0
            except ValueError:
                logger.warning(f"Order Guard: ignoring {name}={raw!r} (not a number)")
                return 0

        def _float(name: str) -> float:
            raw = str(env.get(name, "") or "").strip().replace(",", "")
            try:
                return max(0.0, float(raw)) if raw else 0.0
            except ValueError:
                logger.warning(f"Order Guard: ignoring {name}={raw!r} (not a number)")
                return 0.0

        mode = str(env.get("ORDER_GUARD_SESSION_CHECK", "off") or "off").strip().lower()
        if mode not in SESSION_MODES:
            logger.warning(f"Order Guard: unknown ORDER_GUARD_SESSION_CHECK={mode!r}, using off")
            mode = "off"
        return cls(
            max_orders_per_day=_int("ORDER_GUARD_MAX_ORDERS_PER_DAY"),
            max_daily_loss=_float("ORDER_GUARD_MAX_DAILY_LOSS"),
            session_check=mode,
        )


# --------------------------------------------------------------------------- #
# Pure helpers
# --------------------------------------------------------------------------- #


def ist_today(now: datetime | None = None) -> date:
    """The trading date in India for ``now`` (default: the current time)."""
    now = now or datetime.now(UTC)
    if now.tzinfo is None:
        now = now.replace(tzinfo=UTC)
    return now.astimezone(IST).date()


def _num(value: Any) -> float:
    try:
        return float(str(value).replace(",", ""))
    except (TypeError, ValueError):
        return 0.0


def day_pnl(positions: Iterable[Mapping[str, Any]]) -> float:
    """Sum the broker-reported ``pnl`` of every position row."""
    return round(sum(_num(row.get("pnl")) for row in positions), 2)


def net_quantity(
    positions: Iterable[Mapping[str, Any]], symbol: str, exchange: str, product: str | None = None
) -> int:
    """Net open quantity for one instrument (positive long, negative short)."""
    total = 0
    for row in positions:
        if str(row.get("symbol", "")).upper() != symbol.upper():
            continue
        if str(row.get("exchange", "")).upper() != exchange.upper():
            continue
        if product and row.get("product") and str(row["product"]).upper() != product.upper():
            continue
        total += int(_num(row.get("quantity")))
    return total


def is_reducing(order: Mapping[str, Any], current_net: int) -> bool:
    """True when ``order`` can only shrink (or close) the current position.

    A regular order reduces when it trades against the open side for no more
    than the open quantity. A smart order (``position_size`` present) reduces
    when its target is on the same side and no larger than today's position,
    or flat.
    """
    if "position_size" in order and order.get("position_size") not in (None, ""):
        target = int(_num(order.get("position_size")))
        if current_net == 0:
            return target == 0
        same_side = (target >= 0) == (current_net > 0) or target == 0
        return same_side and abs(target) <= abs(current_net)

    qty = int(_num(order.get("quantity")))
    action = str(order.get("action", "")).upper()
    if qty <= 0 or current_net == 0:
        return False
    if action == "SELL" and current_net > 0:
        return qty <= current_net
    if action == "BUY" and current_net < 0:
        return qty <= -current_net
    return False


def session_state(
    exchange: str, now: datetime, timings: list[Mapping[str, Any]] | None
) -> tuple[bool, str]:
    """Whether ``exchange`` is in session at ``now``.

    ``timings`` is the market-calendar list for the day (``exchange``,
    ``start_time`` and ``end_time`` in epoch milliseconds); an empty list means
    the day is a holiday for every exchange.
    """
    exchange = exchange.upper()
    if exchange not in CALENDAR_EXCHANGES or timings is None:
        return True, ""
    if not timings:
        return False, "the market is closed today (holiday or weekend)"
    key = {"NSE_INDEX": "NSE", "BSE_INDEX": "BSE"}.get(exchange, exchange)
    rows = [t for t in timings if str(t.get("exchange", "")).upper() == key]
    if not rows:
        return False, f"{exchange} has no session today"
    now_ms = int(now.timestamp() * 1000)
    for row in rows:
        if int(row.get("start_time", 0)) <= now_ms <= int(row.get("end_time", 0)):
            return True, ""
    start = datetime.fromtimestamp(int(rows[0].get("start_time", 0)) / 1000, IST)
    end = datetime.fromtimestamp(int(rows[0].get("end_time", 0)) / 1000, IST)
    return False, f"{exchange} is closed (session {start:%H:%M}-{end:%H:%M} IST)"


@dataclass
class Decision:
    allowed: bool
    reason: str = ""
    warnings: list[str] = field(default_factory=list)


def evaluate(
    orders: list[Mapping[str, Any]],
    config: GuardConfig,
    *,
    orders_today: int,
    now: datetime,
    positions: list[Mapping[str, Any]] | None,
    timings: list[Mapping[str, Any]] | None,
) -> Decision:
    """Decide whether a batch of live orders may be sent.

    ``positions`` is the current position book (or None when it could not be
    read or was not needed). Limits that need it fail *closed* for orders that
    add exposure only when the book was read successfully; if the broker could
    not be asked, the order is allowed with a warning rather than blocking a
    trader out of their account because of a network error.
    """
    decision = Decision(True)
    if not config.enabled or not orders:
        return decision

    # 1. Market session
    if config.session_check != "off":
        closed = []
        for order in orders:
            is_open, why = session_state(str(order.get("exchange", "")), now, timings)
            if not is_open:
                closed.append(why)
        if closed:
            message = f"Order Guard: {closed[0]}."
            if config.session_check == "block":
                return Decision(False, message + " Set ORDER_GUARD_SESSION_CHECK=warn for AMO.")
            decision.warnings.append(message)

    # 2. Daily limits (only orders that add exposure are held back)
    breaches = []
    if config.max_orders_per_day and orders_today + len(orders) > config.max_orders_per_day:
        breaches.append(
            f"daily order limit reached ({orders_today}/{config.max_orders_per_day} orders today)"
        )
    if config.max_daily_loss:
        if positions is None:
            decision.warnings.append(
                "Order Guard: could not read the position book, daily loss limit not checked."
            )
        else:
            pnl = day_pnl(positions)
            if pnl <= -config.max_daily_loss:
                breaches.append(
                    f"daily loss limit hit (P&L {pnl:,.2f} vs limit -{config.max_daily_loss:,.2f})"
                )
    if not breaches:
        return decision

    if positions is not None and all(
        is_reducing(
            o,
            net_quantity(
                positions, str(o.get("symbol", "")), str(o.get("exchange", "")), o.get("product")
            ),
        )
        for o in orders
    ):
        decision.warnings.append(
            f"Order Guard: {breaches[0]}; allowed because the order only reduces a position."
        )
        return decision

    return Decision(
        False,
        f"Order Guard: {breaches[0]}. New positions are blocked for the rest of the day; "
        "orders that reduce or close an existing position are still allowed.",
        decision.warnings,
    )


# --------------------------------------------------------------------------- #
# Daily order counter (persisted so a restart does not reset the limit)
# --------------------------------------------------------------------------- #


class DailyCounter:
    """Thread-safe count of live orders sent today, persisted to a JSON file."""

    def __init__(self, path: str | os.PathLike[str] | None = None):
        default = Path(os.getenv("ORDER_GUARD_STATE_FILE", "db/order_guard.json"))
        self.path = Path(path) if path else default
        self._lock = threading.Lock()

    def _read(self) -> dict[str, Any]:
        try:
            return json.loads(self.path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return {}

    def _write(self, data: dict[str, Any]) -> None:
        try:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            tmp = self.path.with_suffix(".tmp")
            tmp.write_text(json.dumps(data), encoding="utf-8")
            os.replace(tmp, self.path)
        except OSError as e:
            logger.warning(f"Order Guard: could not save the order counter: {e}")

    def count(self, today: date) -> int:
        with self._lock:
            data = self._read()
            return int(data.get("count", 0)) if data.get("date") == today.isoformat() else 0

    def add(self, today: date, n: int = 1) -> int:
        with self._lock:
            data = self._read()
            current = int(data.get("count", 0)) if data.get("date") == today.isoformat() else 0
            data = {"date": today.isoformat(), "count": current + max(0, n)}
            self._write(data)
            return data["count"]


_counter = DailyCounter()


# --------------------------------------------------------------------------- #
# Service entry points used by the order services
# --------------------------------------------------------------------------- #


def _load_positions(auth_token: str, broker: str) -> list[Mapping[str, Any]] | None:
    try:
        from services.positionbook_service import get_positionbook_with_auth

        ok, response, _ = get_positionbook_with_auth(auth_token, broker)
        if ok and isinstance(response.get("data"), list):
            return response["data"]
    except Exception as e:  # never let the guard itself break order flow
        logger.warning(f"Order Guard: position book unavailable: {e}")
    return None


def _load_timings(day: date) -> list[Mapping[str, Any]] | None:
    try:
        from services.market_calendar_service import get_timings

        ok, response, _ = get_timings(day.isoformat())
        if ok:
            return response.get("data", [])
    except Exception as e:
        logger.warning(f"Order Guard: market calendar unavailable: {e}")
    return None


def check_live_orders(
    orders: list[Mapping[str, Any]],
    auth_token: str,
    broker: str,
    *,
    config: GuardConfig | None = None,
    now: datetime | None = None,
    counter: DailyCounter | None = None,
    positions_loader: Callable[[str, str], list[Mapping[str, Any]] | None] = _load_positions,
    timings_loader: Callable[[date], list[Mapping[str, Any]] | None] = _load_timings,
) -> Decision:
    """Run Order Guard for live orders about to be sent to ``broker``."""
    config = config or GuardConfig.from_env()
    if not config.enabled or not orders:
        return Decision(True)
    now = now or datetime.now(UTC)
    counter = counter or _counter
    today = ist_today(now)
    orders_today = counter.count(today)

    needs_positions = config.max_daily_loss > 0 or (
        config.max_orders_per_day and orders_today + len(orders) > config.max_orders_per_day
    )
    positions = positions_loader(auth_token, broker) if needs_positions else None
    timings = timings_loader(today) if config.session_check != "off" else None

    decision = evaluate(
        orders, config, orders_today=orders_today, now=now, positions=positions, timings=timings
    )
    if not decision.allowed:
        logger.warning(decision.reason)
    for warning in decision.warnings:
        logger.info(warning)
    return decision


def record_live_orders(n: int = 1, *, now: datetime | None = None, counter=None) -> None:
    """Count ``n`` orders the broker accepted (no-op when the limit is off)."""
    if GuardConfig.from_env().max_orders_per_day <= 0 and counter is None:
        return
    (counter or _counter).add(ist_today(now), n)


def status(*, now: datetime | None = None, counter: DailyCounter | None = None) -> dict[str, Any]:
    """A read-only snapshot of the limits and today's live order count."""
    config = GuardConfig.from_env()
    today = ist_today(now)
    return {
        "enabled": config.enabled,
        "date": today.isoformat(),
        "orders_today": (counter or _counter).count(today),
        "max_orders_per_day": config.max_orders_per_day,
        "max_daily_loss": config.max_daily_loss,
        "session_check": config.session_check,
    }
