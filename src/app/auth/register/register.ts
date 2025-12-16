import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding: 20px;">
      <h1>Registrazione</h1>
      <button>Create Account</button>
      <p>
        Already have an account? <a routerLink="/auth/login">Login here</a>
      </p>
      <p>
        Back to <a routerLink="/">Dashboard</a>
      </p>
    </div>
  `
})
export class Register {}
