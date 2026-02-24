import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import routes from './constants/route';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  routes = routes;
}
