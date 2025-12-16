import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding: 20px;">
      <h1>Login</h1>
      <button>Sign In (Mock)</button>
      <p>
        No account? <a routerLink="/auth/registrazione">Register here</a>
      </p>
      <p>
        Back to <a routerLink="/">Dashboard</a>
      </p>
    </div>
  `
})
export class Login {}
