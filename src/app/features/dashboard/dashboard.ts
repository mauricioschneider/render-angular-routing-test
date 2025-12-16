import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding: 20px;">
      <h1>Dashboard</h1>
      <p>Welcome to the protected area of Direct Manager.</p>
      <hr>
      <a routerLink="/auth/login">Go to Login (Auth Test)</a>
    </div>
  `
})
export class Dashboard {}
