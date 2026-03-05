import { Component } from '@angular/core';
import { ChildOutput } from './child-output/child-output';

@Component({
  selector: 'app-outputs',
  imports: [ChildOutput],
  templateUrl: './outputs.html',
  styleUrl: './outputs.scss',
})
export class Outputs {
  currentBgColor = 'red-500';

  handleColorChange(color: any) {
    this.currentBgColor = color.color;
  }
}
