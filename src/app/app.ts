// ===== src/app/app.ts =====
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '@shared/components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FooterComponent],
  template: `
    <main class="app-container">
      <router-outlet />
      <bloom-footer />
    </main>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background-color: var(--bg-primary);
      color: var(--text-primary);
      font-family: var(--font-family);
    }
  `]
})
export class App {
  protected readonly title = 'Bloom';
}
