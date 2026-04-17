import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { VaccineService } from '../../core/services/vaccine.service';
import { VaccineCardComponent } from './vaccine-card/vaccine-card.component';
import { AddVaccineModalComponent } from './add-vaccine-modal/add-vaccine-modal.component';
import { Vaccine } from '../../models/vaccine.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [VaccineCardComponent, AddVaccineModalComponent],
  template: `
    <div class="dashboard">
      <div class="orb orb-1"></div><div class="orb orb-2"></div>

      <header class="topbar">
        <div class="topbar-logo">
          <div class="logo-icon"><div class="cross-h"></div><div class="cross-v"></div></div>
          <span class="logo-text">Vax<span class="gradient-text">Safe</span></span>
        </div>
        <button class="logout-btn" (click)="logout()" title="Cerrar sesión">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          Salir
        </button>
      </header>

      <main class="main">
        <div class="profile-card">
          <div class="profile-bg"></div>
          <div class="profile-content">
            <div class="avatar">{{ initials() }}</div>
            <div class="profile-info">
              <span class="greeting">
                <svg class="sm-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                Bienvenido/a
              </span>
              <h2>{{ user()?.name || 'Mi perfil' }}</h2>
              <span class="blood-badge">
                <svg class="sm-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>
                Tipo {{ user()?.bloodType || '--' }}
              </span>
            </div>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-card">
            <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="var(--lilac-primary)" stroke-width="2"><path d="m18 2 4 4"></path><path d="m17 7 3-3"></path><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"></path><path d="m9 11 4 4"></path><path d="m5 19-3 3"></path><path d="m14 4 6 6"></path></svg>
            <div class="stat-num gradient-text">{{vaccines().length}}</div>
            <div class="stat-lbl">Total</div>
          </div>
          <div class="stat-card">
            <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <div class="stat-num" style="color: var(--success)">{{applied()}}</div>
            <div class="stat-lbl">Aplicadas</div>
          </div>
          <div class="stat-card">
            <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <div class="stat-num" style="color: var(--warning)">{{pending()}}</div>
            <div class="stat-lbl">Pendientes</div>
          </div>
        </div>

        <div class="list-header">
          <h3>Mis vacunas</h3>
          @if (vaccines().length > 0) {
            <span class="total-badge">{{vaccines().length}} total</span>
          }
        </div>

        @if (loading()) {
          <div class="loading-wrap"><div class="spinner"></div></div>
        } @else if (error()) {
          <div class="error-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            <p>{{error()}}</p>
            <button (click)="load()">Reintentar</button>
          </div>
        } @else if (vaccines().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m18 2 4 4"></path><path d="m17 7 3-3"></path><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"></path><path d="m9 11 4 4"></path><path d="m5 19-3 3"></path><path d="m14 4 6 6"></path></svg>
            </div>
            <h4>Sin vacunas registradas</h4>
            <p>Toca el botón + para agregar tu primera vacuna</p>
          </div>
        } @else {
          <div class="vaccines-list">
            @for (v of vaccines(); track v.id) {
              <app-vaccine-card
                [vaccine]="v"
                (mapClick)="showMap = true"
                (statusToggle)="toggleStatus(v.id)"
                (deleteClick)="deleteVaccine(v.id)"
              />
            }
          </div>
        }
      </main>

      <button class="fab" (click)="showModal = true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      </button>

      @if (showMap) {
        <div class="sheet-backdrop" (click)="showMap = false">
          <div class="side-panel" (click)="$event.stopPropagation()">
            <div class="panel-header">
              <div class="panel-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div class="panel-title-wrap">
                <h3>Centros de Salud</h3>
                <p>Cercanos a tu ubicación</p>
              </div>
              <button class="close-panel" (click)="showMap = false">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            
            <hr class="panel-div" />
            
            <div class="centers-list">
              @for (c of healthCenters; track c.name) {
                <div class="center-item">
                  <div class="center-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                  </div>
                  <div class="center-info">
                    <strong>{{c.name}}</strong>
                    <span [style.color]="c.open24 ? 'var(--success)' : 'var(--text-muted)'">{{c.status}}</span>
                  </div>
                  <div class="center-dist">{{c.distance}}</div>
                </div>
              }
            </div>
            
            <div class="maps-banner">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
              <div>
                <strong>Integración con Maps</strong>
                <small>Mapa interactivo próximamente</small>
              </div>
            </div>
          </div>
        </div>
      }

      @if (showModal) {
        <app-add-vaccine-modal
          (close)="showModal = false"
          (saved)="addVaccine($event)"
        />
      }
    </div>
  `,
  styles: [`
    .dashboard { min-height: 100vh; position: relative; }
    .orb { position: fixed; border-radius: 50%; pointer-events: none; z-index: 0; }
    .orb-1 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(139,124,246,0.12) 0%, transparent 70%); top: -80px; right: 0; }
    .orb-2 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(72,199,234,0.10) 0%, transparent 70%); bottom: 100px; left: -60px; }

    /* TOPBAR */
    .topbar { position: relative; z-index: 10; display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; border-bottom: 1px solid rgba(255,255,255,0.06); }
    .topbar-logo { display: flex; align-items: center; gap: 10px; }
    .logo-icon { width: 34px; height: 34px; border-radius: 10px; background: linear-gradient(135deg, var(--lilac-primary), var(--sky-blue)); display: flex; align-items: center; justify-content: center; position: relative; }
    .cross-h { position: absolute; width: 16px; height: 5px; background: white; border-radius: 2px; }
    .cross-v { position: absolute; width: 5px; height: 16px; background: white; border-radius: 2px; }
    .logo-text { font-size: 20px; font-weight: 800; }
    .logout-btn { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: var(--text-muted); padding: 8px 14px; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s; }
    .logout-btn svg { width: 16px; height: 16px; }
    .logout-btn:hover { border-color: var(--error); color: var(--error); background: rgba(255,107,138,0.1); }

    /* MAIN */
    .main { position: relative; z-index: 1; max-width: 720px; margin: 0 auto; padding: 20px 20px 100px; }

    /* PROFILE */
    .profile-card { position: relative; border-radius: 22px; overflow: hidden; margin-bottom: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
    .profile-bg { position: absolute; inset: 0; background: linear-gradient(135deg, #6C5CE7, #8B7CF6, #48C7EA); }
    .profile-content { position: relative; display: flex; align-items: center; gap: 18px; padding: 20px; }
    
    .avatar { 
      width: 64px; 
      height: 64px; 
      border-radius: 50%; 
      background: rgba(255,255,255,0.2); 
      border: 2px solid rgba(255,255,255,0.6); 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 24px; 
      font-weight: 800; 
      color: white; 
      flex-shrink: 0; 
      text-transform: uppercase;
      letter-spacing: 1px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    
    .profile-info { flex: 1; }
    .greeting { display: flex; align-items: center; gap: 6px; font-size: 12px; color: rgba(255,255,255,0.9); font-weight: 500; }
    .sm-icon { width: 14px; height: 14px; }
    .profile-info h2 { font-size: 22px; font-weight: 800; color: white; margin: 4px 0 8px; letter-spacing: -0.5px; }
    .blood-badge { display: inline-flex; align-items: center; gap: 4px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; padding: 4px 12px; font-size: 12px; font-weight: 600; color: white; }

    /* STATS */
    .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
    .stat-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 16px 10px; display: flex; flex-direction: column; align-items: center; gap: 6px; transition: transform 0.2s; }
    .stat-card:hover { transform: translateY(-2px); background: rgba(255,255,255,0.06); }
    .stat-icon { width: 24px; height: 24px; margin-bottom: 4px; }
    .stat-num { font-size: 26px; font-weight: 800; line-height: 1; }
    .stat-lbl { font-size: 12px; font-weight: 500; color: var(--text-muted); }

    /* LIST */
    .list-header { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
    .list-header h3 { font-size: 18px; font-weight: 800; flex: 1; }
    .total-badge { background: rgba(139,124,246,0.15); color: var(--lilac-light); font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 20px; }
    .vaccines-list { display: flex; flex-direction: column; gap: 12px; }

    .loading-wrap { display: flex; justify-content: center; padding: 60px; }
    .spinner { width: 36px; height: 36px; border: 3px solid var(--divider); border-top-color: var(--lilac-primary); border-radius: 50%; animation: spin 0.7s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .empty-state { text-align: center; padding: 60px 20px; background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.1); border-radius: 20px; }
    .empty-icon { width: 80px; height: 80px; border-radius: 50%; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: var(--text-muted); }
    .empty-icon svg { width: 40px; height: 40px; }
    .empty-state h4 { font-size: 18px; font-weight: 700; margin-bottom: 8px; color: white; }
    .empty-state p { color: var(--text-muted); font-size: 14px; }

    .error-state { text-align: center; padding: 40px; color: var(--error); }
    .error-state svg { width: 48px; height: 48px; margin-bottom: 12px; }
    .error-state p { color: var(--text-muted); margin: 0 0 16px; }
    .error-state button { background: transparent; border: 1px solid var(--error); color: var(--error); border-radius: 10px; padding: 8px 20px; cursor: pointer; font-weight: 600; }

    /* FAB */
    .fab { position: fixed; bottom: 30px; right: 24px; width: 60px; height: 60px; border-radius: 20px; background: linear-gradient(135deg, var(--lilac-dark), var(--sky-blue)); color: white; border: none; cursor: pointer; z-index: 20; box-shadow: 0 10px 25px rgba(108,92,231,0.4); transition: transform 0.2s; display: flex; justify-content: center; align-items: center; }
    .fab svg { width: 28px; height: 28px; }
    .fab:hover { transform: scale(1.08) translateY(-2px); }

    /* SIDE PANEL */
    .sheet-backdrop { position: fixed; inset: 0; background: rgba(0,0,15,0.6); backdrop-filter: blur(4px); z-index: 50; display: flex; justify-content: flex-end; }
    .side-panel { background: #151230; width: 100%; max-width: 400px; height: 100%; padding: 24px; box-shadow: -10px 0 40px rgba(0,0,0,0.5); display: flex; flex-direction: column; animation: slideInRight 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); overflow-y: auto; }
    @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
    
    .panel-header { display: flex; align-items: center; gap: 14px; margin-bottom: 24px; }
    .panel-icon { width: 46px; height: 46px; background: linear-gradient(135deg, var(--lilac-primary), var(--sky-blue)); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: white; }
    .panel-icon svg { width: 24px; height: 24px; }
    .panel-title-wrap { flex: 1; }
    .panel-title-wrap h3 { font-size: 18px; font-weight: 800; color: white; }
    .panel-title-wrap p { font-size: 13px; color: var(--text-muted); margin-top: 2px; }
    .close-panel { background: rgba(255,255,255,0.05); border: none; border-radius: 10px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer; transition: 0.2s; }
    .close-panel:hover { background: rgba(255,255,255,0.1); color: white; }
    .close-panel svg { width: 20px; height: 20px; }
    
    .panel-div { border: none; border-top: 1px solid rgba(255,255,255,0.08); margin-bottom: 24px; }
    
    .centers-list { display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px; }
    .center-item { display: flex; align-items: center; gap: 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 14px; transition: 0.2s; cursor: pointer; }
    .center-item:hover { background: rgba(255,255,255,0.06); border-color: rgba(139,124,246,0.3); }
    .center-icon { width: 42px; height: 42px; background: rgba(72,199,234,0.12); color: var(--sky-blue); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
    .center-icon svg { width: 20px; height: 20px; }
    .center-info { flex: 1; }
    .center-info strong { display: block; font-size: 14px; color: white; margin-bottom: 4px; }
    .center-info span { font-size: 12px; font-weight: 500; }
    .center-dist { background: rgba(139,124,246,0.15); color: var(--lilac-light); font-size: 12px; font-weight: 700; padding: 6px 12px; border-radius: 20px; }
    
    .maps-banner { display: flex; align-items: center; gap: 16px; background: linear-gradient(to right, rgba(139,124,246,0.1), rgba(139,124,246,0.02)); border: 1px solid rgba(139,124,246,0.2); border-radius: 16px; padding: 16px; color: var(--lilac-light); }
    .maps-banner svg { width: 28px; height: 28px; }
    .maps-banner strong { display: block; font-size: 14px; color: white; margin-bottom: 4px; }
    .maps-banner small { font-size: 12px; color: var(--text-muted); }
  `]
})
export class DashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private vaccineService = inject(VaccineService);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);
  showModal = false;
  showMap = false;

  user = this.auth.currentUser;
  vaccines = this.vaccineService.vaccines;
  
  applied = computed(() => this.vaccines().filter(v => v.status === 'APPLIED').length);
  pending = computed(() => this.vaccines().filter(v => v.status === 'PENDING').length);
  
  // Lógica blindada para obtener iniciales
  initials = computed(() => {
    const name = (this.user()?.name || '').trim();
    if (!name) return '?';
    
    const words = name.split(/\s+/);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return words[0][0].toUpperCase();
  });

  healthCenters = [
    { name: 'Hospital General', distance: '1.2 km', status: 'Abierto 24 hrs', open24: true },
    { name: 'Centro de Salud Norte', distance: '2.5 km', status: 'Cierra a las 8 PM', open24: false },
    { name: 'Clínica Municipal', distance: '3.8 km', status: 'Abierto 24 hrs', open24: true },
  ];

  ngOnInit() { 
    this.load(); 
  }

  async load() {
    this.loading.set(true);
    this.error.set(null);
    try { 
      await this.vaccineService.getVaccines(); 
    } catch (e: any) { 
      this.error.set(e.message); 
    } finally { 
      this.loading.set(false); 
    }
  }

  async addVaccine(data: Omit<Vaccine, 'id'>) {
    await this.vaccineService.addVaccine(data);
    this.showModal = false;
  }

  async toggleStatus(id: string) { 
    await this.vaccineService.toggleStatus(id); 
  }
  
  async deleteVaccine(id: string) { 
    await this.vaccineService.deleteVaccine(id); 
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}