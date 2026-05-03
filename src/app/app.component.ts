import { Component } from '@angular/core';
import { HomePage } from './home/home.page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HomePage],
  template: `
    <app-home></app-home>
  `
})
export class AppComponent {}

