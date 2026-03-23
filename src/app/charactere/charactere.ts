import { Component, inject, OnInit, signal  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from '../models/charactere';
import { CharacterDetail } from '../models/charactere';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-character',
  imports: [NgOptimizedImage],
  templateUrl: './charactere.html',
  styleUrl: './charactere.css'
})
export class Character implements OnInit{
  characters:CharacterDetail[] = [];
  private readonly http = inject(HttpClient);

  getCharacters() {
    return this.http.get<ApiResponse>('https://dragonball-api.com/api/characters').subscribe((response) => {
      this.characters=response.items;
    });
  }

  ngOnInit(): void {
    this.getCharacters();
  }



}

