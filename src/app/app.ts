import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { Personnage, ReponsePersonnage } from './data-access/personnage';
import { Personnages } from './personnages/personnages';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, Personnages],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private http = inject(HttpClient);

  tousLesPersonnages$ = this.http
    .get<ReponsePersonnage>('https://dragonball-api.com/api/characters?limit=100')
    .pipe(map((reponse) => reponse.items));
}
