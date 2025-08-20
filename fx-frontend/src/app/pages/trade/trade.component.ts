import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, RateResponse, TradeSide } from '../../services/api.service';

@Component({
  selector: 'app-trade',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trade.component.html',
  styleUrls: ['./trade.component.scss']
})
export class TradeComponent implements OnInit {
  private readonly api = inject(ApiService);

  symbols = signal<string[]>([]);
  base = signal<string>('USD');
  quote = signal<string>('INR');
  side = signal<TradeSide>('BUY');
  amount = signal<number>(1000);
  rate = signal<number | null>(null);
  quoteAmount = computed(() => this.rate() ? this.amount() * (this.rate() as number) : 0);
  placing = signal<boolean>(false);
  error = signal<string | null>(null);
  swapping = signal<boolean>(false);

  // Simple fee model for display
  fees = computed(() => {
    const basis = this.amount() || 0;
    const fee = basis * 0.0075; // 0.75%
    return Math.round(fee * 100) / 100;
  });
  totalToPay = computed(() => (this.amount() || 0) + this.fees());

  ngOnInit() {
    this.api.symbols().subscribe({
      next: (res) => this.symbols.set(res.symbols),
      error: (err) => this.error.set(err?.message ?? 'Failed to load symbols')
    });
    this.refreshRate();
  }

  refreshRate() {
    const base = this.base();
    const quote = this.quote();
    if (!base || !quote || base === quote) {
      this.rate.set(null);
      return;
    }
    this.api.rate(base, quote).subscribe({
      next: (r: RateResponse) => this.rate.set(r.rate),
      error: (err) => this.error.set(err?.message ?? 'Failed to fetch rate')
    });
  }

  swap() {
    this.swapping.set(true);
    const b = this.base();
    this.base.set(this.quote());
    this.quote.set(b);
    this.refreshRate();
    setTimeout(() => this.swapping.set(false), 400);
  }

  submit() {
    this.placing.set(true);
    this.error.set(null);
    this.api.placeTrade({
      base: this.base(),
      quote: this.quote(),
      side: this.side(),
      amount: this.amount(),
      rate: this.rate() ?? undefined
    }).subscribe({
      next: () => {
        this.placing.set(false);
        alert('Trade placed');
      },
      error: (err) => {
        this.placing.set(false);
        this.error.set(err?.message ?? 'Failed to place trade');
      }
    });
  }

  currencySymbol(code: string): string {
    switch ((code || '').toUpperCase()) {
      case 'USD':
      case 'CAD':
      case 'AUD':
      case 'NZD':
        return '$';
      case 'EUR':
        return '€';
      case 'GBP':
        return '£';
      case 'JPY':
        return '¥';
      case 'INR':
        return '₹';
      case 'CHF':
        return 'Fr';
      default:
        return '$';
    }
  }

  currencyFlag(code: string): string {
    switch ((code || '').toUpperCase()) {
      case 'USD': return '🇺🇸';
      case 'EUR': return '🇪🇺';
      case 'GBP': return '🇬🇧';
      case 'JPY': return '🇯🇵';
      case 'INR': return '🇮🇳';
      case 'AUD': return '🇦🇺';
      case 'CAD': return '🇨🇦';
      case 'CHF': return '🇨🇭';
      case 'NZD': return '🇳🇿';
      default: return '🏳️';
    }
  }

  formatRate(): string {
    if (!this.rate()) return '—';
    return `1 ${this.base()} = ${(this.rate() as number).toFixed(5)} ${this.quote()}`;
  }
}


