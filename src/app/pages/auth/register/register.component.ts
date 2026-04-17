import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="orb orb-1"></div><div class="orb orb-2"></div>
      <div class="auth-container">
        <div class="logo-wrap">
          <div class="logo-icon"><div class="cross-h"></div><div class="cross-v"></div></div>
          <span class="logo-text">Vax<span class="gradient-text">Safe</span></span>
        </div>
        <div class="glass-card auth-card">
          <h1>Crear cuenta</h1>
          <p class="subtitle">Completa los datos de tu perfil médico</p>

          <div class="row-2">
            <div class="input-group flex-2">
              <label>Nombre completo</label>
              <input class="glass-input" type="text" placeholder="Ej. Dr. García" [(ngModel)]="name" />
            </div>
            <div class="input-group flex-1">
              <label>Tipo sangre</label>
              <input class="glass-input" type="text" placeholder="O+" [(ngModel)]="bloodType" />
            </div>
          </div>

          <div class="input-group">
            <label>Correo electrónico</label>
            <input class="glass-input" type="email" placeholder="nombre@ejemplo.com" [(ngModel)]="email" />
          </div>

          <div class="input-group">
            <label>Contraseña</label>
            <input class="glass-input" [type]="showPass ? 'text' : 'password'"
              placeholder="Mínimo 6 caracteres" [(ngModel)]="password" />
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

          <div class="input-group">
            <label>Confirmar contraseña</label>
            <input class="glass-input" [type]="showConfirm ? 'text' : 'password'"
              placeholder="Repite la contraseña" [(ngModel)]="confirm"
              [style.borderColor]="!passMatch && confirm ? '#ff4757' : ''" />
            <button class="eye-btn" type="button" (click)="showConfirm = !showConfirm">
               @if (showConfirm) {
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
            <div class="error-banner">Ocurrió un error al registrar los datos.</div>
          }
          @if (success()) {
            <div class="success-banner">Registro exitoso. Redirigiendo...</div>
          }

          <button class="btn-gradient submit-btn" 
            [disabled]="loading() || !canSubmit"
            (click)="doRegister()">
            @if (loading()) { <span>Procesando...</span> } @else { <span>Crear cuenta</span> }
          </button>

          <a routerLink="/auth/login" class="login-link">
            ¿Ya tienes cuenta? <span>Inicia sesión</span>
          </a>
        </div>
        <a routerLink="/" class="back-link">← Volver al inicio</a>
      </div>
    </div>
  `,
  styles: [`
    .auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; padding: 24px; background: var(--bg-navy); overflow: hidden; }
    .orb { position: fixed; border-radius: 50%; pointer-events: none; z-index: 0; filter: blur(80px); }
    .orb-1 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(139,124,246,0.15) 0%, transparent 70%); top: -80px; left: -80px; }
    .orb-2 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(72,199,234,0.1) 0%, transparent 70%); bottom: 80px; right: -60px; }
    
    .auth-container { position: relative; z-index: 1; width: 100%; max-width: 480px; display: flex; flex-direction: column; align-items: center; gap: 24px; }
    
    .logo-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-icon { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--lilac-primary), var(--sky-blue)); display: flex; align-items: center; justify-content: center; position: relative; }
    .cross-h { position: absolute; width: 16px; height: 4px; background: white; border-radius: 2px; }
    .cross-v { position: absolute; width: 4px; height: 16px; background: white; border-radius: 2px; }
    .logo-text { font-size: 24px; font-weight: 800; color: white; }

    .auth-card { padding: 40px; width: 100%; background: var(--glass-white); border: 1px solid var(--glass-border); backdrop-filter: blur(20px); border-radius: 28px; }
    h1 { font-size: 24px; font-weight: 700; color: white; margin-bottom: 8px; text-align: center; }
    .subtitle { color: var(--text-muted); font-size: 14px; margin-bottom: 32px; text-align: center; }

    .row-2 { display: flex; gap: 16px; width: 100%; }
    .flex-2 { flex: 2; }
    .flex-1 { flex: 1; }

    .input-group { position: relative; margin-bottom: 20px; width: 100%; }
    .input-group label { display: block; font-size: 13px; color: var(--text-muted); margin-bottom: 10px; }
    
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

    .login-link { display: block; text-align: center; color: var(--text-muted); font-size: 14px; margin-top: 24px; text-decoration: none; }
    .login-link span { color: var(--lilac-light); font-weight: 600; }
    .back-link { color: var(--text-muted); font-size: 13px; text-decoration: none; margin-top: 10px; }
    .back-link:hover { color: white; }
    
    .error-banner { background: rgba(255, 71, 87, 0.1); border: 1px solid rgba(255, 71, 87, 0.2); color: #ff4757; padding: 12px; border-radius: 12px; font-size: 13px; text-align: center; margin-top: 16px; }
    .success-banner { background: rgba(46, 213, 115, 0.1); border: 1px solid rgba(46, 213, 115, 0.2); color: #2ed573; padding: 12px; border-radius: 12px; font-size: 13px; text-align: center; margin-top: 16px; }
  `]
})
export class RegisterComponent {
  name = ''; bloodType = ''; email = ''; password = ''; confirm = '';
  showPass = false; showConfirm = false;
  loading = signal(false);
  error = signal<string | null>(null);
  success = signal<string | null>(null);

  get passMatch() { return !this.password || !this.confirm || this.password === this.confirm; }
  get canSubmit() { return this.name && this.bloodType && this.email && this.password && this.passMatch; }

  constructor(private auth: AuthService, private router: Router) {}

  async doRegister() {
    if (!this.passMatch) return;
    this.loading.set(true); this.error.set(null); this.success.set(null);
    try {
      await this.auth.register(this.email, this.password, this.name, this.bloodType);
      this.success.set('Registro exitoso');
      setTimeout(() => this.router.navigate(['/auth/login']), 1500);
    } catch (e: any) {
      this.error.set(e.message);
    } finally {
      this.loading.set(false);
    }
  }
}