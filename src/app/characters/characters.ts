import { Component, effect, input, signal } from '@angular/core';
import { Character } from '../models/character';
import { CharacterDetails } from '../character-details/character-details';

@Component({
  selector: 'app-characters',
  imports: [CharacterDetails],
  templateUrl: './characters.html',
  styleUrl: './characters.scss'
})
export class Characters {
  characters = input<Character[]>([]);

  selectedCharacter = signal<Character | undefined>(undefined);

  constructor() {
    effect(() => this.selectedCharacter.set(this.characters()[0]));
  }

  showDetails(character: Character) {
    this.selectedCharacter.set(character);
  }
}
