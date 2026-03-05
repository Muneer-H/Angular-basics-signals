import { Component } from '@angular/core';

// @Component({
//   selector: '[highlighted]',
//   imports: [],
//   templateUrl: './selectors.html',
//   styleUrl: './selectors.scss',
// })
// export class Selectors {}
@Component({
  selector: '.highlighted:not(div)',
  imports: [],
  templateUrl: './selectors.html',
  styleUrl: './selectors.scss',
})
export class Selectors {}
