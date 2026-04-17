import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vaccine } from '../../../models/vaccine.model';

@Component({
  selector: 'app-add-vaccine-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-box" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 2 4 4"></path><path d="m17 7 3-3"></path><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"></path><path d="m9 11 4 4"></path><path d="m5 19-3 3"></path><path d="m14 4 6 6"></path></svg>
          </div>
          <div>
            <h2>Nueva vacuna</h2>
            <p>Completa los datos requeridos</p>
          </div>
        </div>

        <div class="input-group">
          <label>Nombre de la vacuna</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
            <input type="text" placeholder="Ej: COVID-19, Influenza..." [(ngModel)]="name" />
          </div>
        </div>
        
        <div class="input-group">
          <label>Laboratorio / Fabricante</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2v2.71c0 .54-.21 1.05-.59 1.43L3 11.59V22h18v-10.41l-5.41-5.45c-.38-.38-.59-.89-.59-1.43V2h-6z"></path><path d="M3 16h18"></path></svg>
            <input type="text" placeholder="Ej: Pfizer, AstraZeneca..." [(ngModel)]="laboratory" />
          </div>
        </div>
        
        <div class="input-group">
          <label>Fecha de aplicación</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            <input type="date" [(ngModel)]="date" />
          </div>
        </div>

        <div class="status-label">Estado actual</div>
        <div class="status-chips">
          <button class="chip" [class.applied]="status === 'APPLIED'" (click)="status = 'APPLIED'">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Aplicada
          </button>
          <button class="chip" [class.pending]="status === 'PENDING'" (click)="status = 'PENDING'">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            Pendiente
          </button>
        </div>

        <div class="modal-actions">
          <button class="btn-cancel" (click)="close.emit()">Cancelar</button>
          <button class="btn-save" [disabled]="!name || !laboratory" (click)="submit()">Guardar vacuna</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,15,0.7); backdrop-filter: blur(5px); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 20px; animation: fadeIn 0.2s ease-out; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    
    .modal-box { background: linear-gradient(135deg, #1C1A3E, #151230); border: 1px solid rgba(139,124,246,0.25); box-shadow: 0 20px 50px rgba(0,0,0,0.5); border-radius: 24px; padding: 32px; width: 100%; max-width: 440px; transform: translateY(0); animation: slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
    
    .modal-header { display: flex; align-items: center; gap: 16px; margin-bottom: 28px; }
    .modal-icon { width: 48px; height: 48px; background: linear-gradient(135deg, var(--lilac-dark), var(--sky-dark)); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 8px 16px rgba(108,92,231,0.25); }
    .modal-icon svg { width: 24px; height: 24px; }
    h2 { font-size: 20px; font-weight: 800; color: white; margin-bottom: 4px; }
    p { font-size: 13px; color: var(--text-muted); }
    
    .input-group { margin-bottom: 20px; }
    .input-group label { display: block; font-size: 13px; font-weight: 600; color: var(--text-muted); margin-bottom: 8px; }
    
    /* Input Wrapper rediseñado */
    .input-wrap { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 0 16px; transition: 0.2s; }
    .input-wrap:focus-within { border-color: var(--lilac-light); background: rgba(255,255,255,0.06); box-shadow: 0 0 0 3px rgba(139,124,246,0.1); }
    .input-wrap svg { width: 18px; height: 18px; color: var(--text-muted); flex-shrink: 0; }
    .input-wrap input { width: 100%; background: transparent; border: none; color: white; font-size: 14px; padding: 14px 0; outline: none; }
    .input-wrap input::placeholder { color: rgba(255,255,255,0.3); }
    .input-wrap input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(1); opacity: 0.5; cursor: pointer; }
    
    .status-label { font-size: 13px; font-weight: 600; color: var(--text-muted); margin-bottom: 10px; }
    .status-chips { display: flex; gap: 12px; margin-bottom: 32px; }
    .chip { flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; height: 46px; border-radius: 12px; font-size: 13px; font-weight: 600; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); color: var(--text-muted); cursor: pointer; transition: all 0.2s; }
    .chip svg { width: 16px; height: 16px; }
    .chip:hover { background: rgba(255,255,255,0.08); }
    .chip.applied { background: rgba(45,212,160,0.1); border-color: rgba(45,212,160,0.4); color: var(--success); }
    .chip.pending { background: rgba(251,191,36,0.1); border-color: rgba(251,191,36,0.4); color: var(--warning); }
    
    .modal-actions { display: flex; gap: 12px; }
    .btn-cancel { flex: 1; height: 48px; background: transparent; border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; color: white; font-size: 14px; font-weight: 600; cursor: pointer; transition: 0.2s; }
    .btn-cancel:hover { background: rgba(255,255,255,0.05); }
    .btn-save { flex: 1; height: 48px; background: linear-gradient(135deg, var(--lilac-dark), var(--sky-blue)); border: none; border-radius: 14px; color: white; font-size: 14px; font-weight: 700; cursor: pointer; transition: 0.2s; box-shadow: 0 4px 15px rgba(108,92,231,0.3); }
    .btn-save:disabled { opacity: 0.5; cursor: not-allowed; box-shadow: none; }
    .btn-save:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(108,92,231,0.4); }
  `]
})
export class AddVaccineModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<Omit<Vaccine, 'id'>>();

  name = ''; laboratory = ''; date = new Date().toISOString().split('T')[0];
  status: 'APPLIED' | 'PENDING' = 'PENDING';

  submit() {
    if (!this.name || !this.laboratory) return;
    this.saved.emit({ name: this.name, laboratory: this.laboratory, date: this.date, status: this.status });
  }
}