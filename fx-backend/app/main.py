from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .schemas import (
    HealthCheckResponse,
    SymbolsResponse,
    RateResponse,
    TradeRequest,
    TradeResponse,
)
from .services.rates import get_fx_rate, list_currency_symbols
from .storage import TradeStorage
from datetime import datetime, timezone


app = FastAPI(title="FX Spot Trading API", version="0.1.0")

# Allow Angular dev server by default
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:4200",
        "http://127.0.0.1:4200",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


trade_storage = TradeStorage()


@app.get("/healthz", response_model=HealthCheckResponse)
def healthcheck() -> HealthCheckResponse:
    return HealthCheckResponse(status="ok", timestamp=datetime.now(timezone.utc))


@app.get("/symbols", response_model=SymbolsResponse)
def get_symbols() -> SymbolsResponse:
    symbols = list_currency_symbols()
    return SymbolsResponse(symbols=symbols)


@app.get("/rates", response_model=RateResponse)
def get_rate(base: str, quote: str) -> RateResponse:
    base_upper = base.upper()
    quote_upper = quote.upper()
    if base_upper == quote_upper:
        raise HTTPException(status_code=400, detail="Base and quote must differ")
    rate = get_fx_rate(base_upper, quote_upper)
    if rate is None:
        raise HTTPException(status_code=404, detail="Rate not available for requested pair")
    return RateResponse(
        base=base_upper,
        quote=quote_upper,
        rate=rate,
        timestamp=datetime.now(timezone.utc),
    )


@app.post("/trades", response_model=TradeResponse)
def place_trade(trade: TradeRequest) -> TradeResponse:
    base_upper = trade.base.upper()
    quote_upper = trade.quote.upper()
    if base_upper == quote_upper:
        raise HTTPException(status_code=400, detail="Base and quote must differ")

    rate = trade.rate
    if rate is None:
        resolved_rate = get_fx_rate(base_upper, quote_upper)
        if resolved_rate is None:
            raise HTTPException(status_code=404, detail="Rate not available for requested pair")
        rate = resolved_rate

    # Calculate quote amount for a spot trade
    # BUY = buy base using quote (pay quote)
    # SELL = sell base to receive quote (receive quote)
    quote_amount = trade.amount * rate

    created = trade_storage.add_trade(
        base=base_upper,
        quote=quote_upper,
        side=trade.side,
        base_amount=trade.amount,
        quote_amount=quote_amount,
        rate=rate,
    )
    return created


@app.get("/trades", response_model=list[TradeResponse])
def list_trades() -> list[TradeResponse]:
    return trade_storage.list_trades()


