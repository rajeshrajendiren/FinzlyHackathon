import { Routes } from '@angular/router';
import { TradeComponent } from './pages/trade/trade.component';
import { TradesComponent } from './pages/trades/trades.component';

export const routes: Routes = [
  { path: '', redirectTo: 'trade', pathMatch: 'full' },
  { path: 'trade', component: TradeComponent },
  { path: 'trades', component: TradesComponent },
];
