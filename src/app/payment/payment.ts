import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [],
  templateUrl: './payment.html',
  styleUrls: ['./payment.scss'],
})
export class Payment {
  constructor(private location: Location, private router: Router) {}

  goBack() {
    this.router.navigate(['/home']);
  }
   goToAddNewCard() {
    this.router.navigate(['/add-new-card']);
  }
}
