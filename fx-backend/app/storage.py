from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timezone
from typing import List
import uuid

from .schemas import TradeResponse, TradeSide


@dataclass
class StoredTrade:
    id: str
    base: str
    quote: str
    side: TradeSide
    base_amount: float
    quote_amount: float
    rate: float
    created_at: datetime


class TradeStorage:
    def __init__(self) -> None:
        self._trades: List[StoredTrade] = []

    def add_trade(
        self,
        *,
        base: str,
        quote: str,
        side: TradeSide,
        base_amount: float,
        quote_amount: float,
        rate: float,
    ) -> TradeResponse:
        new_trade = StoredTrade(
            id=str(uuid.uuid4()),
            base=base,
            quote=quote,
            side=side,
            base_amount=base_amount,
            quote_amount=quote_amount,
            rate=rate,
            created_at=datetime.now(timezone.utc),
        )
        self._trades.append(new_trade)
        return TradeResponse(**new_trade.__dict__)

    def list_trades(self) -> List[TradeResponse]:
        return [TradeResponse(**t.__dict__) for t in self._trades]


