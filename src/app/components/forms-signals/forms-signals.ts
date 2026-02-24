import { Component, signal } from '@angular/core';

interface LoginData {
  email: string;
  password: string;
}
const loginModel = signal<LoginData>({
  email: '',
  password: '',
});
@Component({
  selector: 'app-forms-signals',
  imports: [],
  templateUrl: './forms-signals.html',
  styleUrl: './forms-signals.scss',
})
export class FormsSignals {}
