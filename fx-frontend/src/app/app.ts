import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <div class="brand">FX Bank</div>
      <nav class="nav">
        <a routerLink="/trade" routerLinkActive="active">Trade</a>
        <a routerLink="/trades" routerLinkActive="active">Trades</a>
      </nav>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('fx-frontend');
}
