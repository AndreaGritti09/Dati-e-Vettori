import { Component } from '@angular/core';
import { UserItem } from '../user-item/user-item'; // <-- Usa ../ invece di ./

@Component({
  selector: 'app-user-list',
  imports: [UserItem],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {
  names: string[] = ['Ari', 'Carlos', 'Felipe', 'Nate'];
}
