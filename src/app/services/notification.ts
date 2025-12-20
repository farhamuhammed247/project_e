import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private BASE_URL = 'https://round8-cure-php-team-two.huma-volve.com/api/v1';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any>(`${this.BASE_URL}/notifications`);
  }

  getUnread() {
    return this.http.get<any>(`${this.BASE_URL}/notifications/unread`);
  }

  markRead(id: number) {
    return this.http.post(`${this.BASE_URL}/notifications/${id}/read`, {});
  }
}



