import { Component } from '@angular/core';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'], // fix: styleUrls, not styleUrl
  imports: [FooterComponent], // only footer
})
export class AppComponent {}
