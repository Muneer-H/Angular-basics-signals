import {
  assertNotInReactiveContext,
  Component,
  effect,
  linkedSignal,
  resource,
  signal,
  WritableSignal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { interval, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  users = signal([
    {
      id: 1,
      name: 'Muneer',
    },
    {
      id: 2,
      name: 'Ayan',
    },
    {
      id: 3,
      name: 'Shayan',
    },
    {
      id: 4,
      name: 'Hashir',
    },
  ]);
  selectedId = linkedSignal(() => this.users()[0].id);
  postResource = resource({
    params: () => this.selectedId(),
    loader: ({ params }) => this.fetchPosts(params),
  });

  async fetchPosts(id: number) {
    console.log(id);
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return res.json();
  }

  handleClick(id: number) {
    this.selectedId.set(id);
    console.log(this.selectedId());
  }
}
