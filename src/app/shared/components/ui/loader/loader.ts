import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'bloom-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="containerClasses">
      @if (type === 'spinner') {
        <div class="spinner" [style.width.px]="size" [style.height.px]="size"></div>
      }
      
      @if (type === 'pulse') {
        <div class="pulse-loader">
          <div class="pulse-dot"></div>
          <div class="pulse-dot"></div>
          <div class="pulse-dot"></div>
        </div>
      }
      
      @if (type === 'wave') {
        <div class="wave-loader">
          <div class="wave-bar"></div>
          <div class="wave-bar"></div>
          <div class="wave-bar"></div>
          <div class="wave-bar"></div>
          <div class="wave-bar"></div>
        </div>
      }
      
      @if (message) {
        <p class="loader-message">{{ message }}</p>
      }
    </div>
  `,
  styles: [`
    .loader-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }

    .loader-fullscreen {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.8);
      z-index: 9999;
    }

    .spinner {
      border: 3px solid rgba(196, 1, 226, 0.3);
      border-top: 3px solid var(--accent-purple);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .pulse-loader {
      display: flex;
      gap: 0.5rem;
    }

    .pulse-dot {
      width: 12px;
      height: 12px;
      background: var(--accent-purple);
      border-radius: 50%;
      animation: pulse-bounce 1.4s infinite ease-in-out both;
    }

    .pulse-dot:nth-child(1) { animation-delay: -0.32s; }
    .pulse-dot:nth-child(2) { animation-delay: -0.16s; }

    .wave-loader {
      display: flex;
      gap: 0.25rem;
      align-items: flex-end;
    }

    .wave-bar {
      width: 4px;
      height: 20px;
      background: var(--accent-green);
      animation: wave-bounce 1.2s infinite ease-in-out;
    }

    .wave-bar:nth-child(1) { animation-delay: -1.2s; }
    .wave-bar:nth-child(2) { animation-delay: -1.1s; }
    .wave-bar:nth-child(3) { animation-delay: -1.0s; }
    .wave-bar:nth-child(4) { animation-delay: -0.9s; }
    .wave-bar:nth-child(5) { animation-delay: -0.8s; }

    .loader-message {
      color: var(--text-primary);
      font-weight: var(--font-weight-medium);
      text-align: center;
      margin: 0;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes pulse-bounce {
      0%, 80%, 100% {
        transform: scale(0);
      }
      40% {
        transform: scale(1);
      }
    }

    @keyframes wave-bounce {
      0%, 40%, 100% {
        transform: scaleY(0.4);
      }
      20% {
        transform: scaleY(1.0);
      }
    }
  `]
})
export class LoaderComponent {
  @Input() type: 'spinner' | 'pulse' | 'wave' = 'spinner';
  @Input() size: number = 40;
  @Input() message: string = '';
  @Input() fullscreen: boolean = false;

  get containerClasses(): string {
    return [
      'loader-container',
      this.fullscreen ? 'loader-fullscreen' : ''
    ].filter(Boolean).join(' ');
  }
}