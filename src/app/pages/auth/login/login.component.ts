import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>

      <div class="auth-container">
        <div class="logo-wrap">
          <div class="logo-icon"><div class="cross-h"></div><div class="cross-v"></div></div>
          <span class="logo-text">Vax<span class="gradient-text">Safe</span></span>
        </div>

        <div class="glass-card auth-card">
          <h1>Iniciar sesión</h1>
          <p class="subtitle">Ingresa tus credenciales para continuar</p>

          <div class="input-group">
            <label>Correo electrónico</label>
            <input class="glass-input" type="email" placeholder="nombre@ejemplo.com"
              [(ngModel)]="email" />
          </div>

          <div class="input-group">
            <label>Contraseña</label>
            <input class="glass-input" [type]="showPass ? 'text' : 'password'"
              placeholder="••••••••" [(ngModel)]="password" />
            <button class="eye-btn" type="button" (click)="showPass = !showPass">
              @if (showPass) {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              } @else {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              }
            </button>
          </div>

          @if (error()) {
            <div class="error-banner">Lo sentimos, las credenciales no coinciden.</div>
          }

          <button class="btn-gradient submit-btn" 
            [disabled]="loading() || !email || !password"
            (click)="doLogin()">
            @if (loading()) { <span>Validando...</span> } @else { <span>Entrar</span> }
          </button>

          <div class="divider"><span>o</span></div>

          <a routerLink="/auth/register" class="btn-outline-link">
            Crear cuenta nueva
          </a>

          <div class="badges">
            <span class="badge">Conexión Segura</span>
            <span class="badge">Encriptación AES</span>
          </div>
        </div>

        <a routerLink="/" class="back-link">← Volver al inicio</a>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      position: relative; padding: 24px; background: var(--bg-navy); overflow: hidden;
    }
    .orb { position: fixed; border-radius: 50%; pointer-events: none; z-index: 0; filter: blur(80px); }
    .orb-1 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(139,124,246,0.15) 0%, transparent 70%); top: -80px; left: -80px; }
    .orb-2 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(72,199,234,0.1) 0%, transparent 70%); bottom: 80px; right: -60px; }
    
    .auth-container { position: relative; z-index: 1; width: 100%; max-width: 400px; display: flex; flex-direction: column; align-items: center; gap: 24px; }
    
    .logo-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-icon { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--lilac-primary), var(--sky-blue)); display: flex; align-items: center; justify-content: center; position: relative; }
    .cross-h { position: absolute; width: 16px; height: 4px; background: white; border-radius: 2px; }
    .cross-v { position: absolute; width: 4px; height: 16px; background: white; border-radius: 2px; }
    .logo-text { font-size: 24px; font-weight: 800; color: white; letter-spacing: -0.5px; }

    .auth-card { padding: 40px; width: 100%; background: var(--glass-white); border: 1px solid var(--glass-border); backdrop-filter: blur(20px); border-radius: 28px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); }
    h1 { font-size: 24px; font-weight: 700; color: white; margin-bottom: 8px; text-align: center; }
    .subtitle { color: var(--text-muted); font-size: 14px; margin-bottom: 32px; text-align: center; }

    .input-group { position: relative; margin-bottom: 20px; width: 100%; }
    .input-group label { display: block; font-size: 13px; color: var(--text-muted); margin-bottom: 10px; font-weight: 500; }
    
    .glass-input { width: 100%; padding: 14px 16px; background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); border-radius: 12px; color: white; transition: 0.3s; }
    .glass-input:focus { border-color: var(--lilac-light); outline: none; background: rgba(255,255,255,0.07); }

    .eye-btn { 
      position: absolute; right: 12px; bottom: 12px; height: 24px; width: 24px;
      background: none; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; opacity: 0.5; transition: 0.3s;
    }
    .eye-btn:hover { opacity: 1; }
    .eye-btn svg { width: 18px; height: 18px; color: white; }

    .submit-btn {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 24px;
    }

    .divider { display: flex; align-items: center; gap: 12px; margin: 24px 0; color: var(--text-muted); font-size: 12px; text-transform: uppercase; letter-spacing: 1px; }
    .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: var(--divider); }
    
    .btn-outline-link {
      display: block; text-align: center; padding: 14px; border: 1px solid var(--glass-border);
      border-radius: 14px; color: white; font-weight: 600; text-decoration: none;
      transition: 0.2s;
    }
    .btn-outline-link:hover { background: rgba(255,255,255,0.05); border-color: var(--text-muted); }

    .badges { display: flex; justify-content: center; gap: 12px; margin-top: 32px; }
    .badge { font-size: 10px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; padding: 4px 8px; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; }
    .back-link { color: var(--text-muted); font-size: 13px; text-decoration: none; margin-top: 10px; transition: 0.2s; }
    .back-link:hover { color: white; }
    
    .error-banner { background: rgba(255, 71, 87, 0.1); border: 1px solid rgba(255, 71, 87, 0.2); color: #ff4757; padding: 12px; border-radius: 12px; font-size: 13px; text-align: center; margin-top: 16px; }
  `]
})
export class LoginComponent {
  email = ''; password = ''; showPass = false;
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private auth: AuthService, private router: Router) {}

  async doLogin() {
    this.loading.set(true);
    this.error.set(null);
    try {
      await this.auth.login(this.email, this.password);
      this.router.navigate(['/dashboard']);
    } catch (e: any) {
      this.error.set(e.message);
    } finally {
      this.loading.set(false);
    }
  }
}