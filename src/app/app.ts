import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Perso } from './models/perso';
import { map } from 'rxjs/operators';
import { Persos } from './persos/persos';
import { AsyncPipe } from '@angular/common';
import { CharactersResponse } from './models/perso-details-reponse';

@Component({
  selector: 'app-root',
  imports: [Persos, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dbz');
  private readonly http = inject(HttpClient);
  
  nbPersos = 8;
  pageCourrante = 1;

  appelApiPersos = (page: number) => {
    return this.http
      .get<CharactersResponse>('https://dragonball-api.com/api/characters?page=' + page + '&limit=' + this.nbPersos)
      .pipe(map(response => response.items));
  }

  persos$ = this.appelApiPersos(this.pageCourrante);

  next = () => {
    this.persos$ = this.appelApiPersos(++this.pageCourrante);
  }
  previous = () => {
    if (this.pageCourrante > 1) {
      this.persos$ = this.appelApiPersos(--this.pageCourrante);
    }
 }
}
