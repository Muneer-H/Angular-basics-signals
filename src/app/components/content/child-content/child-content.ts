import { Component } from '@angular/core';
import { Content } from '../content';

@Component({
  selector: 'app-child-content',
  imports: [Content],
  templateUrl: './child-content.html',
  styleUrl: './child-content.scss',
})
export class ChildContent {}
