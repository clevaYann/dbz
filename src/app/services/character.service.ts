/**
* Service Angular responsable de toutes les requêtes HTTP vers l'API Dragon Ball.
* Il expose deux méthodes :
*   - getCharacters(page, limit) : récupère une liste paginée de personnages
*   - getCharacter(id)           : récupère le détail complet d'un personnage (planète + transformations)
* Ce service est injectable partout dans l'application grâce à providedIn: 'root'.
*/

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, CharacterResponse } from '../models/character.model';

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dragonball-api.com/api';

  getCharacters(page = 1, limit = 12): Observable<CharacterResponse> {
    return this.http.get<CharacterResponse>(
      `${this.baseUrl}/characters?page=${page}&limit=${limit}`
    );
  }

  getCharacter(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.baseUrl}/characters/${id}`);
  }
}
