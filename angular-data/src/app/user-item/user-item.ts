import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-item',
  styleUrl: './user-item.css',
  templateUrl: './user-item.html',
})
export class UserItem {
  name: string;          // <-- la proprietà name
  constructor() {
    this.name = 'Felipe';
    console.log('creato', this.name); // la imposta nel costruttore
  }
}
