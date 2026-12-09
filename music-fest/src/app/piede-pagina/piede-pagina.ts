import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-piede-pagina',
  styleUrl: './piede-pagina.css',
  templateUrl: './piede-pagina.html',
})
export class PiedePagina {
  luogo: string = 'Cortile della Scuola'
  sponsor: string[] = ['Pizzeria da Gino', 'Cartoleria Galvani', 'Bar Ricreazione'];
}
