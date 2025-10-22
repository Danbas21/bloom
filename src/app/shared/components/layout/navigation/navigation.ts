// ===== src/app/shared/components/layout/navigation/navigation.ts (CORREGIDO) =====
import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/application/services/auth.service';

@Component({
  selector: 'bloom-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule,RouterLink],
  template: `
    <nav class="navigation" [class.scrolled]="isScrolled()">
      <div class="container">
        <div class="nav-content">
          <!-- Logo -->
          <div class="nav-brand">
           <div class="logo-container">
                    <img src="assets/images/logo.svg" alt="Bloom Logo" fetchpriority="high" decoding="async"
                        width="170" height="130">
                </div>
            
          </div>

          <!-- Desktop Menu -->
          <div class="nav-menu desktop-only">
            <ul class="nav-list">
              <li class="nav-item">
                <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-link">
                  Inicio
                </a>
              </li>
              <!-- <li class="nav-item">
                <a routerLink="/about" routerLinkActive="active" class="nav-link">
                  Sobre Caredy
                </a>
              </li> -->
              <li class="nav-item">
                <a routerLink="/bloom-info" routerLinkActive="active" class="nav-link">
                  Qué es Bloom
                </a>
              </li>

              <!-- <a routerLink="/masterclass" class="nav-link">🎉 Masterclass Gratis</a> -->
              <!-- <li class="nav-item">
                <a routerLink="/contacto" routerLinkActive="active" class="nav-link">
                  Contacto
                </a>
              </li> -->
            </ul>

            <div class="nav-cta">
               <a href="/checkout" class="mobile-cta-button" (click)="closeMobileMenu()">
              Reservar Ahora
            </a>
              
            </div>
          </div>

          <!-- Mobile Menu Toggle -->
          <button
            class="mobile-toggle"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="isMobileMenuOpen()"
            aria-label="Toggle navigation menu"
          >
            <div class="hamburger">
              <span class="hamburger-line" [class.active]="isMobileMenuOpen()"></span>
              <span class="hamburger-line" [class.active]="isMobileMenuOpen()"></span>
              <span class="hamburger-line" [class.active]="isMobileMenuOpen()"></span>
            </div>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu Overlay -->
    @if (isMobileMenuOpen()) {
      <div class="mobile-overlay" (click)="closeMobileMenu()"></div>
    }

    <!-- Mobile Menu -->
    @if (isMobileMenuOpen()) {
      <div class="mobile-menu" [class.active]="isMobileMenuOpen()">
        <div class="mobile-menu-content">
          <ul class="mobile-nav-list">
            <li class="mobile-nav-item">
              <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" 
                 class="mobile-nav-link" (click)="closeMobileMenu()">
                Inicio
              </a>
            </li>
            <!-- <li class="mobile-nav-item">
              <a routerLink="/about" routerLinkActive="active" 
                 class="mobile-nav-link" (click)="closeMobileMenu()">
                Sobre Caredy
              </a>
            </li> -->
            <li class="mobile-nav-item">
              <a routerLink="/que-es-bloom" routerLinkActive="active" 
                 class="mobile-nav-link" (click)="closeMobileMenu()">
                Qué es Bloom
              </a>
            </li>

              <li class="mobile-nav-item">
              <a routerLink="/masterclass" routerLinkActive="active" 
                 class="mobile-nav-link" (click)="closeMobileMenu()">
                🎉 Masterclass Gratis
              </a>
            </li>


            <!-- <li class="mobile-nav-item">
              <a routerLink="/contacto" routerLinkActive="active" 
                 class="mobile-nav-link" (click)="closeMobileMenu()">
                Contacto
              </a>
            </li> -->
          </ul>

          <div class="mobile-cta">
            
            <a href="/checkout" class="mobile-cta-button" (click)="closeMobileMenu()">
              Reservar Ahora
            </a>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .navigation {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: rgba(0, 0, 0, 0.31);
      backdrop-filter: blur(20px);
      transition: all var(--transition-normal);
      padding: 0.75rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .navigation.scrolled {
      background: rgba(0, 0, 0, 0.98);
      padding: 0.5rem 0;
      box-shadow: 0 4px 30px rgba(196, 1, 226, 0.2);
      border-bottom: 1px solid rgba(196, 1, 226, 0.3);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .nav-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    /* Brand */
    .nav-brand {
      z-index: 1001;
    }

    .brand-link {
      text-decoration: none;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .bloom-logo {
      display: flex;
      align-items: center;
      gap: 0.2rem;
      position: relative;
    }

    .logo-text {
      font-size: 2rem;
      font-weight: var(--font-weight-bold);
      background: linear-gradient(135deg, #DAA520, #FFD700);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.02em;
    }

    .cherry-container {
      position: relative;
      margin: 0 0.1rem;
    }

    .cherry {
      font-size: 1.5rem;
      filter: drop-shadow(0 2px 4px rgba(196, 1, 226, 0.3));
      animation: float 3s ease-in-out infinite;
    }

    .brand-tagline {
      font-size: 0.6rem;
      font-weight: var(--font-weight-medium);
      color: var(--accent-green);
      letter-spacing: 0.15em;
      text-transform: uppercase;
      margin-top: -0.2rem;
      opacity: 0.9;
    }

    /* Desktop Menu */
    .nav-menu {
      display: flex;
      align-items: center;
      gap: 3rem;
    }

    .nav-list {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 2.5rem;
    }

    .nav-link {
      color: var(--text-primary);
      text-decoration: none;
      font-weight: var(--font-weight-medium);
      font-size: 0.95rem;
      position: relative;
      transition: all var(--transition-normal);
      padding: 0.5rem 0;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 0;
      height: 2px;
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      transition: width var(--transition-normal);
    }

    .nav-link:hover::after,
    .nav-link.active::after {
      width: 100%;
    }

    .nav-link:hover,
    .nav-link.active {
      color: var(--accent-green);
      transform: translateY(-1px);
    }

    .cta-button {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      color: white;
      padding: 0.8rem 1.8rem;
      border-radius: var(--radius-full);
      text-decoration: none;
      font-weight: var(--font-weight-semibold);
      font-size: 0.9rem;
      transition: all var(--transition-normal);
      display: inline-block;
      box-shadow: 0 4px 15px rgba(196, 1, 226, 0.3);
    }

    .cta-button:hover {
      background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(196, 1, 226, 0.4);
    }

    /* Mobile Toggle */
    .mobile-toggle {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      z-index: 1002;
      border-radius: var(--radius-md);
      transition: background var(--transition-normal);
    }

    .mobile-toggle:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .hamburger {
      display: flex;
      flex-direction: column;
      width: 24px;
      height: 18px;
      justify-content: space-between;
    }

    .hamburger-line {
      width: 100%;
      height: 2px;
      background: var(--text-primary);
      transition: all 0.3s ease;
      transform-origin: center;
      border-radius: 1px;
    }

    .hamburger-line.active:nth-child(1) {
      transform: rotate(45deg) translate(5px, 5px);
      background: var(--accent-cyan);
    }

    .hamburger-line.active:nth-child(2) {
      opacity: 0;
      transform: scaleX(0);
    }

    .hamburger-line.active:nth-child(3) {
      transform: rotate(-45deg) translate(7px, -6px);
      background: var(--accent-cyan);
    }

    /* Mobile Overlay */
    .mobile-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.8);
      z-index: 1001;
      backdrop-filter: blur(5px);
      animation: fadeIn 0.3s ease-out;
    }

    /* Mobile Menu */
    .mobile-menu {
      position: fixed;
      top: 0;
      right: -100%;
      width: 280px;
      height: 100vh;
      background: linear-gradient(135deg, 
        rgba(0, 0, 0, 0.98) 0%, 
        rgba(26, 0, 51, 0.98) 100%);
      backdrop-filter: blur(20px);
      border-left: 1px solid rgba(196, 1, 226, 0.3);
      z-index: 1002;
      transition: right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
    }

    .mobile-menu.active {
      right: 0;
    }

    .mobile-menu-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      padding: 2rem;
      gap: 2rem;
    }

    .mobile-nav-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      width: 100%;
    }

    .mobile-nav-item {
      opacity: 0;
      transform: translateX(30px);
      animation: slideInRight 0.4s ease-out forwards;
    }

    .mobile-menu.active .mobile-nav-item:nth-child(1) { animation-delay: 0.1s; }
    .mobile-menu.active .mobile-nav-item:nth-child(2) { animation-delay: 0.2s; }
    .mobile-menu.active .mobile-nav-item:nth-child(3) { animation-delay: 0.3s; }
    .mobile-menu.active .mobile-nav-item:nth-child(4) { animation-delay: 0.4s; }

    .mobile-nav-link {
      color: var(--text-primary);
      text-decoration: none;
      font-size: 1.1rem;
      font-weight: var(--font-weight-medium);
      padding: 1rem 2rem;
      display: block;
      text-align: center;
      border-radius: var(--radius-lg);
      transition: all var(--transition-normal);
      border: 1px solid transparent;
    }

    .mobile-nav-link:hover,
    .mobile-nav-link.active {
      background: rgba(196, 1, 226, 0.15);
      border-color: var(--accent-purple);
      color: var(--accent-green);
      transform: scale(1.02);
    }

    .mobile-cta {
      opacity: 0;
      transform: translateY(20px);
      animation: slideInUp 0.4s ease-out 0.5s forwards;
      width: 100%;
    }

    .mobile-cta-button {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      color: white;
      padding: 1rem 2rem;
      border-radius: var(--radius-full);
      text-decoration: none;
      font-weight: var(--font-weight-semibold);
      font-size: 1rem;
      display: block;
      text-align: center;
      transition: all var(--transition-normal);
      box-shadow: 0 8px 25px rgba(196, 1, 226, 0.3);
    }

    .mobile-cta-button:hover {
      background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(196, 1, 226, 0.4);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .navigation {
        padding: 0.5rem 0;
      }

      .container {
        padding: 0 1rem;
      }

      .desktop-only {
        display: none;
      }

      .mobile-toggle {
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .logo-text {
        font-size: 1.8rem;
      }

      .cherry {
        font-size: 1.3rem;
      }

      .brand-tagline {
        font-size: 0.55rem;
      }
    }

    @media (min-width: 769px) {
      .mobile-toggle {
        display: none;
      }

      .mobile-menu,
      .mobile-overlay {
        display: none;
      }
    }

    @media (min-width: 1200px) {
      .nav-list {
        gap: 3rem;
      }

      .nav-link {
        font-size: 1rem;
      }

      .logo-text {
        font-size: 2.2rem;
      }

      .cherry {
        font-size: 1.7rem;
      }
    }

    /* Animations */
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33% { transform: translateY(-3px) rotate(2deg); }
      66% { transform: translateY(2px) rotate(-1deg); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Focus states */
    .nav-link:focus,
    .mobile-nav-link:focus,
    .cta-button:focus,
    .mobile-cta-button:focus,
    .mobile-toggle:focus {
      outline: 2px solid var(--accent-cyan);
      outline-offset: 2px;
    }

    /* Prevent body scroll when menu is open */
    :host {
      display: block;
    }

    .user-link {
  display: flex;
  align-items: center;
  gap: 5px;
}

.user-icon {
  font-size: 1.2rem;
}

.login-link {
  color: var(--accent-green) !important;
  font-weight: 600;
}

.cta-button {
  display: none;
}

@media (min-width: 1024px) {
  .cta-button {
    display: block;
  }
}

.mobile-cta {
  width: 100%;
  margin-top: 10px;
}
  `]
})
export class NavigationComponent implements OnInit {
  
  private readonly router = inject(Router);

  // Angular 20: Signals for state management
  private readonly isMobileMenuOpenSignal = signal(false);
  private readonly isScrolledSignal = signal(false);

  readonly isMobileMenuOpen = this.isMobileMenuOpenSignal.asReadonly();
  readonly isScrolled = this.isScrolledSignal.asReadonly();

  constructor(public authService: AuthService) {
    // Listen to route changes to close mobile menu
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.closeMobileMenu();
      });

    // Listen to scroll events
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolledSignal.set(window.scrollY > 50);
      });

      // Close mobile menu on window resize
      window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
          this.closeMobileMenu();
        }
      });
    }
  }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpenSignal.update((isOpen) => !isOpen);
    this.handleBodyScroll();
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpenSignal.set(false);
    this.handleBodyScroll();
  }

  private handleBodyScroll(): void {
    if (typeof document !== 'undefined') {
      if (this.isMobileMenuOpen()) {
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
      } else {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
      }
    }
  }
}