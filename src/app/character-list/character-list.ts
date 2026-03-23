import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Character, CharacterResponse } from '../models/character'; 
@Component({
  selector: 'app-character-list',
  standalone: true,
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss',
  imports: [] 
})
export class CharacterList implements OnInit {
  private http = inject(HttpClient);

  characters = signal<Character[]>([]);

  ngOnInit(): void {
    this.fetchCharacters();
  }

  fetchCharacters(): void {
    this.http.get<CharacterResponse>('https://dragonball-api.com/api/characters')
      .subscribe((response) => {
        this.characters.set(response.items);
      });
  }
}