import { Component,inject,input} from '@angular/core';
import { ApiResponse } from '../models/charactere';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Detail } from '../detail/detail';

@Component({
  selector: 'app-character',
  imports: [AsyncPipe,Detail],
  templateUrl: './charactere.html',
  styleUrl: './charactere.css'
})

export class Character {

  private readonly http = inject(HttpClient);
  readonly characters$ = this.http.get<ApiResponse>('https://dragonball-api.com/api/characters').pipe(map(response => response.items));


}

