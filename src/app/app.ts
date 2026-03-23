// Composant racine de l'application.
// Il fournit le squelette de la page : un header avec le titre cliquable (lien vers l'accueil)
// et un <router-outlet> qui affiche le composant correspondant à la route active.

import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
