/** Définit les routes de l'application 
*  - ''               : affiche la liste des personnages (CharacterListComponent)
*  - 'characters/:id' : affiche le détail d'un personnage (CharacterDetailComponent)
*  - '**'             : toute URL inconnue redirige vers la liste
*/

import { Routes } from '@angular/router';
import { CharacterList } from './components/character-list/character-list.component';
import { CharacterDetail } from './components/character-detail/character-detail.component';

export const routes: Routes = [
  { path: '', component: CharacterList },
  { path: 'characters/:id', component: CharacterDetail },
  { path: '**', redirectTo: '' }
];
