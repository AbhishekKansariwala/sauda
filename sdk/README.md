# sauda-sdk

The Python client for a Sauda instance: orders, market data, account, options,
alerts, the WebSocket feed, a technical-indicator library (`sauda_sdk.ta`) and a
backtesting engine.

```bash
pip install -e ./sdk          # from the repository root
```

```python
from sauda_sdk import api, ta

client = api(api_key="your-sauda-api-key", host="http://127.0.0.1:5000")
print(client.funds())
```

## Optional native core

By default the package installs as pure Python and the indicators run on NumPy.
The Rust core in `rust/` makes indicators faster and is required by the
backtesting engine. To build it you need a Rust toolchain and maturin:

```bash
cd sdk
pip install maturin
maturin develop --release
```

## License

MIT. See `LICENSE` and `third_party/sauda-sdk/LICENSE`.
