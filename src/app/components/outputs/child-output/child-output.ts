import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { BehaviorSubject } from 'rxjs';
@Component({
  selector: 'app-child-output',
  imports: [],
  templateUrl: './child-output.html',
  styleUrl: './child-output.scss',
})
export class ChildOutput implements OnInit {
  colors = [
    { id: 1, name: 'Red', color: 'bg-red-500' },
    {
      id: 2,
      name: 'Green',
      color: 'bg-green-500',
    },
    {
      id: 3,
      name: 'Blue',
      color: 'bg-blue-500',
    },
    {
      id: 4,
      name: 'Yellow',
      color: 'bg-yellow-500',
    },
    {
      id: 5,
      name: 'Orange',
      color: 'bg-orange-500',
    },
    {
      id: 6,
      name: 'Purple',
      color: 'bg-purple-500',
    },
    {
      id: 7,
      name: 'Pink',
      color: 'bg-pink-500',
    },
    {
      id: 8,
      name: 'Cyan',
      color: 'bg-cyan-500',
    },
    {
      id: 9,
      name: 'Teal',
      color: 'bg-teal-500',
    },
    {
      id: 10,
      name: 'Indigo',
      color: 'bg-indigo-500',
    },
    {
      id: 11,
      name: 'Gray',
      color: 'bg-gray-500',
    },
    {
      id: 12,
      name: 'Black',
      color: 'text-white bg-black',
    },
  ];
  private cdr = inject(ChangeDetectorRef);
  selectedColorName: string = this.colors[0].name;
  private selectedColorSubject = new BehaviorSubject<{ id: number; name: string; color: string }>(
    this.colors[0],
  );
  selectedColor = this.selectedColorSubject.asObservable();
  colorEmitter = outputFromObservable(this.selectedColor);
  ngOnInit(): void {
    this.selectedColor.subscribe((color) => {
      this.selectedColorName = color.name;
      this.cdr.markForCheck();
    });
    setInterval(() => {
      this.selectedColorSubject.next(this.colors[Math.floor(Math.random() * this.colors.length)]);
    }, 1000);
  }
}
