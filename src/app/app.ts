import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {AsyncPipe} from '@angular/common';
import {ApiResponse, Personnage} from '../models/Personnage';
import {map} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dbz');
  private readonly http = inject(HttpClient);

  personnages$ = this.http
    .get<ApiResponse>('https://dragonball-api.com/api/characters')
    .pipe(
      map(item => item.items)
    );
}
