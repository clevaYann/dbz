import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { Character } from '../models/character';
import { CharacterDetailsResponse } from '../models/character-details-response';

interface DragonBallCharacterDetails {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

@Component({
  selector: 'app-character-details',
  imports: [AsyncPipe],
  templateUrl: './character-details.html',
  styleUrl: './character-details.scss'
})
export class CharacterDetails {
  private readonly http = inject(HttpClient);

  character = input.required<Character>();

  character$: Observable<Character | undefined> = of(undefined);

  constructor() {
    effect(() => (this.character$ = this.getCharacterDetails(this.character())));
  }

  private getCharacterDetails(character: Character): Observable<Character> {
    return this.http
      .get<DragonBallCharacterDetails>(`https://dragonball-api.com/api/characters/${character.id}`)
      .pipe(
        map((response) => ({
          ...character,
          description: response.description,
          image: response.image,
          ki: response.ki,
          maxKi: response.maxKi,
          race: response.race,
          gender: response.gender,
          affiliation: response.affiliation
        })),
      );
  }
}
