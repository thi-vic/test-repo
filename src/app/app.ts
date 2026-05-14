import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Navbar],
  template: `
    <app-navbar />
    <main>
      <!-- sections will be added per feature PR -->
    </main>
  `,
  styles: [`main { padding-top: 68px; }`],
})
export class App {}
