import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-item',
  styleUrl: './user-item.css',
  templateUrl: './user-item.html',
})
export class UserItem {
  @Input() name = ''; // <-- riceve il valore dal padre
  // il costruttore con 'Felipe' non serve più: cancellalo
}
