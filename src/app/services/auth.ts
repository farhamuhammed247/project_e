import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private BASE_URL = 'https://round8-cure-php-team-two.huma-volve.com/api/v1';
  token = signal<string | null>(localStorage.getItem('token'));

  constructor(private http: HttpClient) {}

  login(phone: string, password: string) {
    return this.http.post<any>(`${this.BASE_URL}/auth/login`, {
      phone,
      password
    });
  }

  verifyOtp(user_id: number, otp: string) {
    return this.http.post<any>(`${this.BASE_URL}/auth/otp/verify`, {
      user_id,
      otp
    }).pipe(
      tap(res => {
        localStorage.setItem('token', res.data.token);
        this.token.set(res.data.token);
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    this.token.set(null);
  }
}
