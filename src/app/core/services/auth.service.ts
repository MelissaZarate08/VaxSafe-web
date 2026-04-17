import { Injectable, signal } from '@angular/core';
import { UserProfile } from '../../models/user.model';

interface StoredUser {
  password: string;
  profile: UserProfile;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private db = new Map<string, StoredUser>();
  private _currentUser = signal<UserProfile | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = () => this._currentUser() !== null;

  async login(email: string, password: string): Promise<void> {
    await this.delay(700);
    const user = this.db.get(email);
    if (!user || user.password !== password) {
      throw new Error('Credenciales incorrectas o usuario no registrado.');
    }
    this._currentUser.set(user.profile);
  }

  async register(email: string, password: string, name: string, bloodType: string): Promise<void> {
    await this.delay(700);
    if (this.db.has(email)) {
      throw new Error('Este correo ya está registrado.');
    }
    const profile: UserProfile = { name, bloodType, email };
    this.db.set(email, { password, profile });
  }

  logout(): void {
    this._currentUser.set(null);
  }

  private delay = (ms: number) => new Promise(r => setTimeout(r, ms));
}