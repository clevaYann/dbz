import { Component, input ,output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../models/character';


@Component({
  selector: 'app-characters-details',
  imports: [CommonModule],
  templateUrl: './charactersDetails.html'
})
export class CharactersDetails {
    char = input.required<Character>();
    closeDetails = output<void>();
    closeDetail() {
    this.closeDetails.emit(); 
    }
}