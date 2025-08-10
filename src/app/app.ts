import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Protofolio } from './protofolio/protofolio';

@Component({
  selector: 'app-root',
  imports: [Navbar, Protofolio],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'N1-app';
}
