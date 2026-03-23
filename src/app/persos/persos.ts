import { Component, input } from '@angular/core';
import { Perso } from '../models/perso';

@Component({
  selector: 'app-persos',
  imports: [],
  templateUrl: './persos.html',
  styleUrl: './persos.scss',
})
export class Persos {
  persos = input<Perso[]>([]);
}
