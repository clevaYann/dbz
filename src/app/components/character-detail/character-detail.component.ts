/**
 * Composant de la page détail d'un personnage.
 * Le paramètre de route :id est injecté directement via input() grâce à withComponentInputBinding().
 * Un effect() dans le constructeur se déclenche à chaque changement de l'input id
 * et appelle CharacterService pour récupérer les données complètes du personnage :
 * informations de base, planète d'origine et liste de ses transformations.
 */

import { Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CharacterService } from '../../services/character.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-detail',
  imports: [RouterLink],
  templateUrl: './character-detail.component.html',
  styleUrl: './character-detail.component.scss'
})
export class CharacterDetail {
  private readonly characterService = inject(CharacterService);

  id = input.required<string>();
  character = signal<Character | null>(null);
  loading = signal(true);

  constructor() {
    effect(() => {
      this.loading.set(true);
      this.characterService.getCharacter(Number(this.id())).subscribe({
        next: (c) => {
          this.character.set(c);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
    });
  }
}
