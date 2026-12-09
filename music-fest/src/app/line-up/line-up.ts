import { Component } from '@angular/core';
import { BandCard } from '../band-card/band-card';

@Component({
  selector: 'app-line-up',
  imports: [BandCard],
  styleUrl: './line-up.css',
  templateUrl: './line-up.html',
})
export class LineUp {
  band: string[] = [
    'Boh',
    'Senza Nome',
    'Quelli Che Sanno Suonare',
    'I Bhai <3'
  ]
}
