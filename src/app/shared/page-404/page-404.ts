import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-404',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="text-align: center; padding: 50px;">
      <h1 style="color: red;">404</h1>
      <p>Page not found</p>
      <a routerLink="/">Return Home</a>
    </div>
  `
})
export class Page404 {}
