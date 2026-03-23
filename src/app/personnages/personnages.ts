import {Component, input} from '@angular/core';
import {Personnage} from '../Model/Personnage';

@Component({
  selector: 'app-personnages',
  imports: [],
  templateUrl: './personnages.html',
  styleUrl: './personnages.scss',
})
export class Personnages {
    personnage = input.required<Personnage>();
}
