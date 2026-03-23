/**
 * Composant de présentation (dumb component) qui affiche la carte d'un personnage.
 * Il reçoit un objet Character en entrée via @input et affiche son image, son nom,
 * sa race, son ki et son affiliation. Un clic sur la carte navigue vers la page détail
 * du personnage via RouterLink (/characters/:id).
 */

import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-card',
  imports: [RouterLink],
  templateUrl: './character-card.component.html',
  styleUrl: './character-card.component.scss'
})
export class CharacterCard {
  character = input.required<Character>();
}
