import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Personnages} from './personnages/personnages';
import {ApiResponse, Personnage} from './Model/Personnage';
import {map} from 'rxjs';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Personnages, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dbz');
  private readonly http = inject(HttpClient);
  personnages$ = this.http.get<ApiResponse>('https://dragonball-api.com/api/characters').pipe(
    map(item => item.items)
  )
}
