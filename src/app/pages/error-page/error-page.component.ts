import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-error-page',
  standalone: true,
  template: `
    <div class="error-page">
      <h1>{{ statusCode }}</h1>
      <p>{{ message }}</p>
      <button (click)="goHome()">Go Back Home</button>
    </div>
  `
})
export class ErrorPageComponent {
  statusCode = history.state?.statusCode || 404;
  message = history.state?.message || 'Page Not Found';

  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/']);
  }
}
