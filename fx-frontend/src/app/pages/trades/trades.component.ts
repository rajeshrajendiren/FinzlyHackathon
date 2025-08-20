import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, TradeResponse } from '../../services/api.service';

@Component({
  selector: 'app-trades',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trades.component.html',
  styleUrls: ['./trades.component.scss']
})
export class TradesComponent implements OnInit {
  private readonly api = inject(ApiService);
  trades = signal<TradeResponse[]>([]);

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.api.listTrades().subscribe({
      next: (rows) => this.trades.set(rows),
      error: () => {}
    });
  }
}


