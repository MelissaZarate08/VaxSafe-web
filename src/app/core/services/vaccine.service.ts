import { Injectable, signal } from '@angular/core';
import { Vaccine, VaccineStatus } from '../../models/vaccine.model';

@Injectable({ providedIn: 'root' })
export class VaccineService {
  private _vaccines = signal<Vaccine[]>([]);
  readonly vaccines = this._vaccines.asReadonly();

  private nextId = 1;

  async getVaccines(): Promise<Vaccine[]> {
    await this.delay(500);
    return this._vaccines();
  }

  async addVaccine(data: Omit<Vaccine, 'id'>): Promise<void> {
    await this.delay(400);
    const vaccine: Vaccine = { ...data, id: String(this.nextId++) };
    this._vaccines.update(list => [...list, vaccine]);
  }

  async toggleStatus(id: string): Promise<void> {
    await this.delay(300);
    this._vaccines.update(list =>
      list.map(v => v.id === id
        ? { ...v, status: v.status === 'APPLIED' ? 'PENDING' : 'APPLIED' as VaccineStatus }
        : v
      )
    );
  }

  async deleteVaccine(id: string): Promise<void> {
    await this.delay(300);
    this._vaccines.update(list => list.filter(v => v.id !== id));
  }

  private delay = (ms: number) => new Promise(r => setTimeout(r, ms));
}