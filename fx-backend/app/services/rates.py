from __future__ import annotations

from typing import Dict, List, Optional


# Simple set of supported currencies
SUPPORTED_SYMBOLS: List[str] = [
    "USD",
    "EUR",
    "GBP",
    "JPY",
    "INR",
    "AUD",
    "CAD",
    "CHF",
    "NZD",
]


# Base USD rates for a simple, deterministic demo (not real-time)
USD_RATES: Dict[str, float] = {
    "EUR": 0.92,
    "GBP": 0.78,
    "JPY": 156.0,
    "INR": 83.5,
    "AUD": 1.52,
    "CAD": 1.36,
    "CHF": 0.88,
    "NZD": 1.66,
}


def list_currency_symbols() -> List[str]:
    return sorted(SUPPORTED_SYMBOLS)


def get_fx_rate(base: str, quote: str) -> Optional[float]:
    base = base.upper()
    quote = quote.upper()
    if base == quote:
        return 1.0

    if base == "USD":
        return USD_RATES.get(quote)

    if quote == "USD":
        inv = USD_RATES.get(base)
        return 1.0 / inv if inv else None

    # Cross via USD: base->USD->quote
    base_to_usd = get_fx_rate(base, "USD")
    usd_to_quote = get_fx_rate("USD", quote)
    if base_to_usd is None or usd_to_quote is None:
        return None
    return base_to_usd * usd_to_quote


