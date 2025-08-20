from datetime import datetime
from enum import Enum
from pydantic import BaseModel, Field, condecimal, validator
from typing import List, Optional


class HealthCheckResponse(BaseModel):
    status: str
    timestamp: datetime


class SymbolsResponse(BaseModel):
    symbols: List[str]


class RateResponse(BaseModel):
    base: str
    quote: str
    rate: float
    timestamp: datetime


class TradeSide(str, Enum):
    BUY = "BUY"
    SELL = "SELL"


class TradeRequest(BaseModel):
    base: str = Field(..., description="Base currency (e.g. USD)")
    quote: str = Field(..., description="Quote currency (e.g. EUR)")
    side: TradeSide
    amount: float = Field(..., gt=0, description="Amount of base currency to trade")
    rate: Optional[float] = Field(None, gt=0, description="Optional rate; if omitted, server resolves")

    @validator("base", "quote")
    def validate_ccy(cls, v: str) -> str:
        v = v.upper().strip()
        if len(v) != 3:
            raise ValueError("Currency code must be 3 letters")
        return v


class TradeResponse(BaseModel):
    id: str
    base: str
    quote: str
    side: TradeSide
    base_amount: float
    quote_amount: float
    rate: float
    created_at: datetime


