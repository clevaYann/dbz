import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CharactersType } from './models/Character';
import { Characters } from './characters/characters';

@Component({
  selector: 'app-root',
  imports: [Characters],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dbz');

  private http = inject(HttpClient); 

  characters = signal<CharactersType>({ items: [] });
  
  currentPage = 1;
  isLoading = signal(false);

  constructor() {
    // On lance le premier chargement
    this.loadMore();
  }

  loadMore() {
    this.isLoading.set(true);
    
    this.http.get<CharactersType>(`https://dragonball-api.com/api/characters?page=${this.currentPage}`)
      .subscribe(response => {
        this.characters.update(current => ({
          ...response,
          items: [...current.items, ...response.items]
        }));

        this.currentPage++;
        this.isLoading.set(false);
      });
  }
}
