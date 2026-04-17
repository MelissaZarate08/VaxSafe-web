import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Vaccine } from '../../../models/vaccine.model';

@Component({
  selector: 'app-vaccine-card',
  standalone: true,
  template: `
    <div class="vaccine-card" [class.applied]="vaccine.status === 'APPLIED'">
      <div class="status-bar"></div>
      <div class="card-content">
        <div class="vac-icon">
          @if (vaccine.status === 'APPLIED') {
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 2 4 4"></path><path d="m17 7 3-3"></path><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"></path><path d="m9 11 4 4"></path><path d="m5 19-3 3"></path><path d="m14 4 6 6"></path></svg>
          } @else {
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          }
        </div>
        
        <div class="vac-info">
          <h3>{{vaccine.name}}</h3>
          <p class="lab">{{vaccine.laboratory}}</p>
          <div class="badges-row">
            <span class="badge-date">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              {{vaccine.date}}
            </span>
            <span class="badge-status" [class.applied]="vaccine.status === 'APPLIED'">
              {{vaccine.status === 'APPLIED' ? 'Aplicada' : 'Pendiente'}}
            </span>
          </div>
        </div>

        <div class="actions">
          @if (vaccine.status === 'PENDING') {
            <button class="action-btn map" title="Ver centros de salud" (click)="mapClick.emit()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </button>
          }
          <button class="action-btn toggle" title="Cambiar estado" (click)="statusToggle.emit()">
            @if (vaccine.status === 'APPLIED') {
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
            } @else {
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle></svg>
            }
          </button>
          <button class="action-btn del" title="Eliminar registro" (click)="deleteClick.emit()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .vaccine-card { position: relative; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; overflow: hidden; transition: all 0.2s; }
    .vaccine-card:hover { transform: translateY(-2px); border-color: rgba(139,124,246,0.3); background: rgba(255,255,255,0.05); }
    .vaccine-card.applied { border-color: rgba(45,212,160,0.2); }
    
    .status-bar { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: linear-gradient(to bottom, var(--warning), rgba(251,191,36,0.4)); }
    .applied .status-bar { background: linear-gradient(to bottom, var(--success), rgba(45,212,160,0.4)); }
    
    .card-content { display: flex; align-items: center; gap: 14px; padding: 16px 14px 16px 20px; }
    
    .vac-icon { width: 46px; height: 46px; min-width: 46px; background: rgba(251,191,36,0.1); color: var(--warning); border-radius: 14px; display: flex; align-items: center; justify-content: center; }
    .vac-icon svg { width: 22px; height: 22px; }
    .applied .vac-icon { background: rgba(45,212,160,0.1); color: var(--success); }
    
    .vac-info { flex: 1; min-width: 0; }
    h3 { font-size: 16px; font-weight: 700; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 2px; }
    .lab { font-size: 13px; color: var(--text-muted); margin: 0 0 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    
    .badges-row { display: flex; gap: 8px; flex-wrap: wrap; }
    .badge-date { display: flex; align-items: center; gap: 4px; background: rgba(139,124,246,0.1); border: 1px solid rgba(139,124,246,0.2); color: var(--lilac-light); font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 8px; }
    .badge-date svg { width: 12px; height: 12px; }
    .badge-status { display: flex; align-items: center; background: rgba(251,191,36,0.1); border: 1px solid rgba(251,191,36,0.2); color: var(--warning); font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 8px; }
    .badge-status.applied { background: rgba(45,212,160,0.1); border-color: rgba(45,212,160,0.2); color: var(--success); }
    
    .actions { display: flex; flex-direction: column; gap: 6px; }
    .action-btn { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); color: var(--text-muted); width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s; }
    .action-btn svg { width: 16px; height: 16px; }
    .action-btn:hover { background: rgba(255,255,255,0.1); color: white; }
    
    .action-btn.map:hover { background: rgba(72,199,234,0.15); color: var(--sky-blue); border-color: rgba(72,199,234,0.3); }
    .action-btn.toggle:hover { background: rgba(45,212,160,0.15); color: var(--success); border-color: rgba(45,212,160,0.3); }
    .action-btn.del:hover { background: rgba(255,107,138,0.15); color: var(--error); border-color: rgba(255,107,138,0.3); }
  `]
})
export class VaccineCardComponent {
  @Input() vaccine!: Vaccine;
  @Output() mapClick = new EventEmitter<void>();
  @Output() statusToggle = new EventEmitter<void>();
  @Output() deleteClick = new EventEmitter<void>();
}