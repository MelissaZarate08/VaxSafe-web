import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="landing">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>

      <nav class="nav">
        <div class="nav-logo">
          <div class="logo-icon">
            <div class="cross-h"></div>
            <div class="cross-v"></div>
          </div>
          <span class="logo-text">Vax<span class="gradient-text">Safe</span></span>
        </div>
        <div class="nav-actions">
        </div>
      </nav>

      <section class="hero">
        <div class="hero-badge">Gestión de vacunas</div>
        <h1>Tu historial de vacunas,<br><span class="gradient-text">seguro y siempre contigo</span></h1>
        <p class="hero-sub">VaxSafe te permite llevar un control completo de tus vacunas, recibir recordatorios y encontrar centros de salud cercanos.</p>
        <div class="hero-actions">
          <button class="btn-hero-primary" (click)="go('/auth/register')">
            Crear cuenta gratuita →
          </button>
        </div>
      </section>

      <section class="features">
        <h2 class="section-title">¿Por qué <span class="gradient-text">VaxSafe</span>?</h2>
        <p class="section-sub"></p>
        <div class="features-grid">
          @for (f of features; track f.title) {
            <div class="feature-card">
              <div class="feature-icon" [innerHTML]="getSafeIcon(f.icon)"></div>
              <h3>{{f.title}}</h3>
              <p>{{f.desc}}</p>
            </div>
          }
        </div>
      </section>

      <section class="how-it-works">
        <h2 class="section-title">Empieza en <span class="gradient-text">3 pasos</span></h2>
        <div class="steps">
          @for (s of steps; track s.title; let i = $index) {
            <div class="step">
              <div class="step-num">{{i + 1}}</div>
              <h3>{{s.title}}</h3>
              <p>{{s.desc}}</p>
            </div>
          }
        </div>
      </section>

      <footer class="footer">
        <p>VaxSafe 2026 - Tu salud, bien organizada. 💙</p>
      </footer>
    </div>
  `,
  styles: [`
    .landing {
      min-height: 100vh;
      background-color: var(--bg-navy);
      color: white;
      position: relative;
      overflow-x: hidden;
    }

    .section-sub { 
  color: var(--text-muted); 
  margin-bottom: 50px; /* Antes era 48px, súbelo hasta que te guste el espacio */
}

    /* Orbes */
    .orb { position: fixed; border-radius: 50%; pointer-events: none; z-index: 0; filter: blur(80px); }
    .orb-1 { width: 600px; height: 600px; background: radial-gradient(circle, rgba(139,124,246,0.15) 0%, transparent 70%); top: -100px; left: -100px; }
    .orb-2 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(72,199,234,0.12) 0%, transparent 70%); bottom: 100px; right: -100px; }
    .orb-3 { width: 300px; height: 300px; background: radial-gradient(circle, rgba(108,92,231,0.1) 0%, transparent 70%); top: 40%; left: 60%; }

    /* Navbar */
    .nav {
      position: relative; z-index: 10;
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 40px;
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--divider);
    }
    .nav-logo { display: flex; align-items: center; gap: 10px; }
    .logo-icon {
      width: 36px; height: 36px; border-radius: 10px;
      background: linear-gradient(135deg, var(--lilac-dark), var(--sky-blue));
      display: flex; align-items: center; justify-content: center;
      position: relative;
    }
    .cross-h { position: absolute; width: 18px; height: 6px; background: white; border-radius: 2px; }
    .cross-v { position: absolute; width: 6px; height: 18px; background: white; border-radius: 2px; }
    .logo-text { font-size: 22px; font-weight: 800; }

    .nav-actions { display: flex; gap: 12px; }
    .btn-nav-outline {
      background: transparent; border: 1px solid var(--glass-border);
      color: var(--text-muted); border-radius: 10px; padding: 8px 18px;
      &:hover { border-color: var(--lilac-primary); color: white; }
    }
    .btn-nav-solid {
      background: linear-gradient(135deg, var(--lilac-dark), var(--sky-blue));
      color: white; border-radius: 10px; padding: 8px 18px; font-weight: 700;
    }

    /* Hero */
    .hero {
      position: relative; z-index: 1;
      text-align: center; padding: 100px 24px;
      max-width: 850px; margin: 0 auto;
    }
    .hero-badge {
      display: inline-block; background: rgba(139,124,246,0.1);
      border: 1px solid rgba(139,124,246,0.2); border-radius: 20px;
      padding: 6px 16px; font-size: 13px; color: var(--lilac-light); margin-bottom: 24px;
    }
    .hero h1 { font-size: clamp(32px, 5vw, 56px); font-weight: 900; line-height: 1.1; margin-bottom: 20px; }
    .hero-sub { color: var(--text-muted); font-size: 18px; margin-bottom: 40px; }
    .btn-hero-primary {
      background: linear-gradient(135deg, var(--lilac-dark), var(--sky-blue));
      color: white; border-radius: 16px; padding: 18px 36px;
      font-size: 16px; font-weight: 700; transition: 0.3s;
      &:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(108,92,231,0.3); }
    }

    /* Cards & Icons */
    .features { padding: 60px 24px; max-width: 1100px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
    .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
    
    .feature-card {
      background: var(--glass-white);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(12px);
      border-radius: 24px; padding: 32px; text-align: left;
      transition: 0.3s;
      &:hover { border-color: var(--lilac-primary); transform: translateY(-5px); }
    }

    .feature-icon { 
      width: 44px; height: 44px; color: white; margin-bottom: 20px; 
      display: flex; align-items: center; justify-content: center;
    }
    ::ng-deep .feature-icon svg { width: 100%; height: 100%; }

    .how-it-works { padding: 80px 24px; text-align: center; position: relative; z-index: 1; }
    .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 30px; margin-top: 50px; }
    .step-num {
      width: 50px; height: 50px; background: linear-gradient(135deg, var(--lilac-dark), var(--sky-blue));
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      margin: 0 auto 20px; font-weight: 800; font-size: 20px;
    }

    .footer { padding: 40px; text-align: center; border-top: 1px solid var(--divider); color: var(--text-muted); }
  `]
})
export class LandingComponent {
  private router = inject(Router);
  private sanitizer = inject(DomSanitizer);

  features = [
    { 
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-1.6-1.6c-1-1-1-2.5 0-3.4L14 4"/><path d="m10.5 8.5 4 4"/><path d="m12.5 6.5 4 4"/><path d="m8.5 10.5 4 4"/><path d="m6.5 12.5 4 4"/><path d="M2 22l5-5"/></svg>`, 
      title: 'Registro completo', 
      desc: 'Guarda todas tus vacunas con laboratorio y fecha de forma sencilla.' 
    },
    { 
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`, 
      title: 'Control de pendientes', 
      desc: 'Visualiza de un vistazo qué vacunas tienes pendientes.' 
    },
    { 
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/><path d="M9 22V12h6v10"/><path d="M2 9h20"/><path d="M12 2v4"/><path d="m10 4 4 4"/><path d="m14 4-4 4"/></svg>`, 
      title: 'Centros cercanos', 
      desc: 'Encuentra hospitales y centros de salud cercanos.' 
    },
    { 
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5L12 2 8.1 9.5C6.1 11.1 5 13 5 15a7 7 0 0 0 7 7Z"/></svg>`, 
      title: 'Perfil médico', 
      desc: 'Almacena tu tipo de sangre y datos personales.' 
    },
    { 
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`, 
      title: 'Privacidad total', 
      desc: 'Tus datos son tuyos. No compartimos tu información con terceros.' 
    },
    { 
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`, 
      title: 'Rápido y sencillo', 
      desc: 'Interfaz intuitiva diseñada para ahorrarte tiempo.' 
    },
  ];

  steps = [
    { title: 'Crea tu cuenta', desc: 'Regístrate en menos de un minuto.' },
    { title: 'Añade tus vacunas', desc: 'Registra cada vacuna y su estado actual.' },
    { title: 'Mantén el control', desc: 'Actualiza estados y encuentra centros de salud.' },
  ];

  getSafeIcon(icon: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(icon);
  }

  go(path: string) {
    this.router.navigate([path]);
  }
}