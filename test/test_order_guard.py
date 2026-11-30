"""Order Guard: daily order/loss limits and market-session checks for live orders."""

from __future__ import annotations

from datetime import datetime, timezone

import pytest

import restx_api  # noqa: F401 - imported first, as the app does, to settle its import cycle
from services import order_guard
from services.order_guard import (
    DailyCounter,
    Decision,
    GuardConfig,
    check_live_orders,
    day_pnl,
    evaluate,
    is_reducing,
    ist_today,
    net_quantity,
    session_state,
)

# 2026-12-01 10:00 IST == 04:30 UTC, a normal Tuesday session.
MORNING = datetime(2026, 12, 1, 4, 30, tzinfo=timezone.utc)
# 2026-12-01 18:00 IST == 12:30 UTC, after the equity close.
EVENING = datetime(2026, 12, 1, 12, 30, tzinfo=timezone.utc)


def _ms(hh: int, mm: int) -> int:
    """Epoch ms for 2026-12-01 hh:mm IST."""
    utc = datetime(2026, 12, 1, hh, mm, tzinfo=timezone.utc).timestamp() - 5.5 * 3600
    return int(utc * 1000)


NSE_DAY = [
    {"exchange": "NSE", "start_time": _ms(9, 15), "end_time": _ms(15, 30)},
    {"exchange": "NFO", "start_time": _ms(9, 15), "end_time": _ms(15, 30)},
    {"exchange": "MCX", "start_time": _ms(9, 0), "end_time": _ms(23, 55)},
]

BUY = {"symbol": "SBIN", "exchange": "NSE", "action": "BUY", "quantity": "10", "product": "MIS"}
SELL = {"symbol": "SBIN", "exchange": "NSE", "action": "SELL", "quantity": "10", "product": "MIS"}
LONG_10 = [{"symbol": "SBIN", "exchange": "NSE", "product": "MIS", "quantity": "10", "pnl": "-250.5"}]


# --------------------------------------------------------------------- config


def test_config_is_off_by_default():
    cfg = GuardConfig.from_env({})
    assert not cfg.enabled
    assert cfg == GuardConfig(0, 0.0, "off")


def test_config_reads_and_sanitises_env():
    cfg = GuardConfig.from_env(
        {
            "ORDER_GUARD_MAX_ORDERS_PER_DAY": "25",
            "ORDER_GUARD_MAX_DAILY_LOSS": "5,000",
            "ORDER_GUARD_SESSION_CHECK": "BLOCK",
        }
    )
    assert cfg == GuardConfig(25, 5000.0, "block")
    assert cfg.enabled


@pytest.mark.parametrize(
    "env",
    [
        {"ORDER_GUARD_MAX_ORDERS_PER_DAY": "lots"},
        {"ORDER_GUARD_MAX_DAILY_LOSS": "-100"},
        {"ORDER_GUARD_SESSION_CHECK": "maybe"},
    ],
)
def test_bad_config_values_fall_back_to_off(env):
    assert not GuardConfig.from_env(env).enabled


# -------------------------------------------------------------------- helpers


def test_ist_today_rolls_over_at_ist_midnight():
    # 19:00 UTC on 30 Nov is 00:30 IST on 1 Dec.
    assert ist_today(datetime(2026, 11, 30, 19, 0, tzinfo=timezone.utc)).isoformat() == "2026-12-01"
    assert ist_today(datetime(2026, 11, 30, 18, 0, tzinfo=timezone.utc)).isoformat() == "2026-11-30"


def test_day_pnl_and_net_quantity():
    rows = LONG_10 + [
        {"symbol": "INFY", "exchange": "NSE", "product": "CNC", "quantity": "-5", "pnl": "1,000"},
        {"symbol": "SBIN", "exchange": "NSE", "product": "CNC", "quantity": "3", "pnl": None},
    ]
    assert day_pnl(rows) == pytest.approx(749.5)
    assert net_quantity(rows, "SBIN", "NSE") == 13
    assert net_quantity(rows, "SBIN", "NSE", "MIS") == 10
    assert net_quantity(rows, "INFY", "NSE") == -5
    assert net_quantity(rows, "TCS", "NSE") == 0


@pytest.mark.parametrize(
    "order,net,expected",
    [
        (SELL, 10, True),  # closes a long
        ({**SELL, "quantity": "11"}, 10, False),  # flips to short
        (BUY, 10, False),  # adds to a long
        (BUY, -20, True),  # covers part of a short
        (BUY, 0, False),  # opens a new position
        ({**BUY, "position_size": "0"}, 10, True),  # smart order: go flat
        ({**BUY, "position_size": "5"}, 10, True),  # smart order: trim
        ({**BUY, "position_size": "15"}, 10, False),  # smart order: add
        ({**BUY, "position_size": "-5"}, 10, False),  # smart order: reverse
        ({**BUY, "position_size": "-5"}, -10, True),  # smart order: trim a short
    ],
)
def test_is_reducing(order, net, expected):
    assert is_reducing(order, net) is expected


def test_session_state_open_closed_and_holiday():
    assert session_state("NSE", MORNING, NSE_DAY) == (True, "")
    is_open, why = session_state("NSE", EVENING, NSE_DAY)
    assert not is_open and "09:15-15:30 IST" in why
    assert session_state("MCX", EVENING, NSE_DAY)[0] is True  # commodities trade late
    assert session_state("NSE", MORNING, [])[0] is False  # full holiday
    assert session_state("CRYPTO", EVENING, [])[0] is True  # not calendar-managed
    assert session_state("NSE", EVENING, None)[0] is True  # calendar unavailable


# ------------------------------------------------------------------- evaluate


def test_disabled_guard_allows_everything():
    d = evaluate([BUY], GuardConfig(), orders_today=10_000, now=EVENING, positions=None, timings=[])
    assert d == Decision(True)


def test_order_limit_blocks_new_exposure_but_allows_exits():
    cfg = GuardConfig(max_orders_per_day=3)
    assert evaluate([BUY], cfg, orders_today=2, now=MORNING, positions=[], timings=None).allowed

    blocked = evaluate([BUY], cfg, orders_today=3, now=MORNING, positions=LONG_10, timings=None)
    assert not blocked.allowed
    assert "daily order limit reached (3/3" in blocked.reason

    exit_ok = evaluate([SELL], cfg, orders_today=3, now=MORNING, positions=LONG_10, timings=None)
    assert exit_ok.allowed
    assert "only reduces" in exit_ok.warnings[0]


def test_batch_counts_every_order_against_the_limit():
    cfg = GuardConfig(max_orders_per_day=5)
    d = evaluate([BUY] * 3, cfg, orders_today=3, now=MORNING, positions=[], timings=None)
    assert not d.allowed


def test_loss_limit():
    cfg = GuardConfig(max_daily_loss=200)
    blocked = evaluate([BUY], cfg, orders_today=0, now=MORNING, positions=LONG_10, timings=None)
    assert not blocked.allowed and "daily loss limit hit" in blocked.reason
    assert evaluate([SELL], cfg, orders_today=0, now=MORNING, positions=LONG_10, timings=None).allowed

    under = GuardConfig(max_daily_loss=500)
    assert evaluate([BUY], under, orders_today=0, now=MORNING, positions=LONG_10, timings=None).allowed


def test_loss_limit_fails_open_with_a_warning_when_positions_are_unknown():
    cfg = GuardConfig(max_daily_loss=1)
    d = evaluate([BUY], cfg, orders_today=0, now=MORNING, positions=None, timings=None)
    assert d.allowed
    assert "could not read the position book" in d.warnings[0]


def test_session_check_modes():
    warn = evaluate(
        [BUY], GuardConfig(session_check="warn"), orders_today=0, now=EVENING, positions=None,
        timings=NSE_DAY,
    )
    assert warn.allowed and "NSE is closed" in warn.warnings[0]

    block = evaluate(
        [BUY], GuardConfig(session_check="block"), orders_today=0, now=EVENING, positions=None,
        timings=NSE_DAY,
    )
    assert not block.allowed and "NSE is closed" in block.reason

    in_session = evaluate(
        [BUY], GuardConfig(session_check="block"), orders_today=0, now=MORNING, positions=None,
        timings=NSE_DAY,
    )
    assert in_session == Decision(True)


# ---------------------------------------------------------- counter + service


def test_daily_counter_persists_and_resets_each_day(tmp_path):
    path = tmp_path / "guard.json"
    counter = DailyCounter(path)
    day = ist_today(MORNING)
    assert counter.count(day) == 0
    counter.add(day)
    counter.add(day, 2)
    assert DailyCounter(path).count(day) == 3  # survives a restart
    assert counter.count(ist_today(datetime(2026, 12, 2, 4, 30, tzinfo=timezone.utc))) == 0


def test_check_live_orders_only_reads_positions_when_needed(tmp_path):
    counter = DailyCounter(tmp_path / "c.json")
    calls = []

    def positions(token, broker):
        calls.append((token, broker))
        return LONG_10

    cfg = GuardConfig(max_orders_per_day=2)
    d = check_live_orders(
        [BUY], "tok", "zerodha", config=cfg, now=MORNING, counter=counter,
        positions_loader=positions, timings_loader=lambda day: NSE_DAY,
    )
    assert d.allowed and calls == []

    counter.add(ist_today(MORNING), 2)
    d = check_live_orders(
        [BUY], "tok", "zerodha", config=cfg, now=MORNING, counter=counter,
        positions_loader=positions, timings_loader=lambda day: NSE_DAY,
    )
    assert not d.allowed and calls == [("tok", "zerodha")]


def test_status_snapshot(tmp_path, monkeypatch):
    monkeypatch.setenv("ORDER_GUARD_MAX_ORDERS_PER_DAY", "40")
    monkeypatch.setenv("ORDER_GUARD_SESSION_CHECK", "warn")
    counter = DailyCounter(tmp_path / "s.json")
    counter.add(ist_today(MORNING), 7)
    snap = order_guard.status(now=MORNING, counter=counter)
    assert snap == {
        "enabled": True,
        "date": "2026-12-01",
        "orders_today": 7,
        "max_orders_per_day": 40,
        "max_daily_loss": 0.0,
        "session_check": "warn",
    }


# ------------------------------------------------------- order service wiring


def _order():
    return {
        "apikey": "k",
        "strategy": "test",
        "symbol": "SBIN",
        "exchange": "NSE",
        "action": "BUY",
        "quantity": "1",
        "pricetype": "MARKET",
        "product": "MIS",
    }


def test_place_order_refuses_before_reaching_the_broker(monkeypatch):
    from services import place_order_service as svc

    monkeypatch.setattr(svc, "get_analyze_mode", lambda: False)
    monkeypatch.setattr(
        svc.order_guard,
        "check_live_orders",
        lambda orders, token, broker: Decision(False, "Order Guard: daily order limit reached"),
    )

    def _no_broker(*_a, **_k):
        raise AssertionError("the broker must not be called")

    monkeypatch.setattr(svc, "place_order_with_auth", _no_broker)
    ok, body, status = svc.place_order(_order(), auth_token="tok", broker="zerodha")
    assert (ok, status) == (False, 403)
    assert body == {"status": "error", "message": "Order Guard: daily order limit reached"}


def test_place_order_passes_warnings_through(monkeypatch):
    from services import place_order_service as svc

    monkeypatch.setattr(svc, "get_analyze_mode", lambda: False)
    monkeypatch.setattr(
        svc.order_guard,
        "check_live_orders",
        lambda orders, token, broker: Decision(True, "", ["Order Guard: NSE is closed."]),
    )
    monkeypatch.setattr(
        svc,
        "place_order_with_auth",
        lambda *a, **k: (True, {"status": "success", "orderid": "1"}, 200),
    )
    ok, body, status = svc.place_order(_order(), auth_token="tok", broker="zerodha")
    assert (ok, status) == (True, 200)
    assert body == {"status": "success", "orderid": "1", "warnings": ["Order Guard: NSE is closed."]}


def test_sandbox_orders_are_never_guarded(monkeypatch):
    from services import place_order_service as svc

    monkeypatch.setattr(svc, "get_analyze_mode", lambda: True)

    def _fail(*_a, **_k):
        raise AssertionError("guard must not run in analyzer mode")

    monkeypatch.setattr(svc.order_guard, "check_live_orders", _fail)
    assert svc.guard_live_orders([_order()], "tok", "zerodha", "placeorder", _order()) == ([], None)
