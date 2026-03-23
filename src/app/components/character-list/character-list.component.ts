/**
 * Composant de la page principale affichant la liste paginée des personnages Dragon Ball.
 * Le signal currentPage pilote les chargements : un effect() dans le constructeur
 * s'abonne automatiquement à CharacterService à chaque changement de page.
 * La pagination appelle simplement currentPage.set(n) pour déclencher le rechargement.
 * Chaque personnage est passé au composant CharacterCard pour l'affichage en grille.
 */

import { Component, effect, inject, signal } from '@angular/core';
import { CharacterCard } from '../character-card/character-card.component';
import { CharacterService } from '../../services/character.service';
import { Character, CharacterMeta } from '../../models/character.model';

@Component({
  selector: 'app-character-list',
  imports: [CharacterCard],
  templateUrl: './character-list.component.html',
  styleUrl: './character-list.component.scss'
})
export class CharacterList {
  private readonly characterService = inject(CharacterService);

  characters = signal<Character[]>([]);
  meta = signal<CharacterMeta | null>(null);
  loading = signal(true);
  currentPage = signal(1);

  constructor() {
    effect(() => {
      this.loading.set(true);
      this.characterService.getCharacters(this.currentPage()).subscribe({
        next: (res) => {
          this.characters.set(res.items);
          this.meta.set(res.meta);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
    });
  }

  loadPage(page: number): void {
    this.currentPage.set(page);
  }
}
