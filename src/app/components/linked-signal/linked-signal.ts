import { Component, linkedSignal, resource, signal } from '@angular/core';
import { Selectors } from '../selectors/selectors';

@Component({
  selector: 'app-linked-signal',
  imports: [Selectors],
  templateUrl: './linked-signal.html',
  styleUrl: './linked-signal.scss',
})
export class LinkedSignal {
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
  selectedId = linkedSignal({
    source: this.users,
    computation: (n, p) => {
      return n.find((opt) => opt.id == p?.value)?.id ?? n[0].id;
    },
  });
  postResource = resource({
    params: () => this.selectedId(),
    loader: ({ params }) => this.fetchPosts(params as number),
  });

  async fetchPosts(id: number) {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return res.json();
  }

  handleClick(id: number) {
    this.selectedId.set(id);
  }

  addUser() {
    this.users.update((users) => {
      return [{ id: 5, name: 'Hello' }, ...users];
    });
  }
}
