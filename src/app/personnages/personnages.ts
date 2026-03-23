import { Component, input } from '@angular/core';
import { Personnage } from '../data-access/personnage';
import { CartePersonnage } from '../carte-personnage/carte-personnage';

@Component({
  selector: 'app-personnages',
  imports: [CartePersonnage],
  templateUrl: './personnages.html',
  styleUrl: './personnages.scss',
})
export class Personnages {
  personnages = input<Personnage[]>([]);
}
