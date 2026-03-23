import { Component, input } from '@angular/core';
import { CharactersType } from '../models/Character';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-characters',
  imports: [SlicePipe],
  templateUrl: './characters.html',
  styleUrl: './characters.scss',
})
export class Characters {
  characters = input<CharactersType>();

}
