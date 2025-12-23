import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification';
@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrls: ['./notification.scss'],
})
export class Notification implements OnInit {

  notifications: any[] = [];

  constructor(
    private router: Router,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.notificationService.getUnread().subscribe({
      next: (res) => {
        this.notifications = res.notifications || [];
      },
      error: (err) => {
        console.error('Notifications Error', err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  markRead(id: number): void {
    this.notificationService.markAsRead(id).subscribe(() => {
      this.loadNotifications();
    });
  }
}
