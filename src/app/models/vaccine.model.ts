export type VaccineStatus = 'APPLIED' | 'PENDING';

export interface Vaccine {
  id: string;
  name: string;
  laboratory: string;
  date: string;
  status: VaccineStatus;
}