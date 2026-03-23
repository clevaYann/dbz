import { Component, inject, OnInit,output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, } from '@angular/common/http';
import { Character, ApiResponse } from '../models/character'; // Import de l'interface
import {CharactersDetails} from '../charactersDetails/charactersDetails'

@Component({
  selector: 'app-characters',
  imports: [CommonModule,CharactersDetails],
  templateUrl: './characters.html'
})
export class Characters implements OnInit {
  characters: Character[] = [];
  details : Character|null = null;
  apiUrl = 'https://dragonball-api.com/api/characters?limit=100';

  private http: HttpClient = inject(HttpClient);

  ngOnInit(): void {
    this.http.get<ApiResponse>(this.apiUrl).subscribe((data) => {
      this.characters = data.items;
    });
  }

  public onCharacter(char : Character){
    this.details=char;
  }
}