import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Character } from './models/character';
import { Characters } from './characters/characters';
import { Filters } from './filters/filters';


@Component({
  selector: 'app-root',
  imports: [Characters, Filters],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  private allCharacters: Character[] = [];
  readonly characters = signal(this.allCharacters);

  ngOnInit(): void {
    this.http.get<Character[]>('dbz.data.json').subscribe((characters) => {
      this.allCharacters = characters;
      this.characters.set(characters);
    });
  }

  filterCharacters(input: string) {
    this.characters.set(
      this.allCharacters.filter((character) => character.name.toLowerCase().includes(input.toLowerCase())),
    );
  }
}
