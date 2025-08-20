import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type TradeSide = 'BUY' | 'SELL';

export interface SymbolsResponse { symbols: string[] }
export interface RateResponse { base: string; quote: string; rate: number; timestamp: string }
export interface TradeRequest { base: string; quote: string; side: TradeSide; amount: number; rate?: number }
export interface TradeResponse { id: string; base: string; quote: string; side: TradeSide; base_amount: number; quote_amount: number; rate: number; created_at: string }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8000';

  symbols() {
    return this.http.get<SymbolsResponse>(`${this.baseUrl}/symbols`);
  }

  rate(base: string, quote: string) {
    return this.http.get<RateResponse>(`${this.baseUrl}/rates`, { params: { base, quote } });
  }

  placeTrade(body: TradeRequest) {
    return this.http.post<TradeResponse>(`${this.baseUrl}/trades`, body);
  }

  listTrades() {
    return this.http.get<TradeResponse[]>(`${this.baseUrl}/trades`);
  }
}


