import { Component, input } from '@angular/core';
import { Personnage } from '../data-access/personnage';

@Component({
  selector: 'app-carte-personnage',
  imports: [],
  templateUrl: './carte-personnage.html',
  styleUrl: './carte-personnage.scss',
})
export class CartePersonnage {
  personnage = input.required<Personnage>();
}
