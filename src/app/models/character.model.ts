/**
 * Définit les interfaces TypeScript représentant les données renvoyées par l'API Dragon Ball.
 * Ces types sont utilisés dans tout le projet pour garantir la cohérence des données :
 *   - Planet          : une planète (nom, état, description, image)
 *   - Transformation  : une forme de transformation d'un personnage (nom, ki, image)
 *   - Character       : un personnage complet avec ses stats, sa planète et ses transformations
 *   - CharacterMeta   : métadonnées de pagination (page courante, nombre total de pages, etc.)
 *   - CharacterLinks  : liens vers les pages suivante/précédente/première/dernière
 *   - CharacterResponse : structure complète de la réponse de la liste des personnages
 */

export interface Planet {
  id: number;
  name: string;
  isDestroyed: boolean;
  description: string;
  image: string;
}

export interface Transformation {
  id: number;
  name: string;
  image: string;
  ki: string;
}

export interface Character {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
  originPlanet?: Planet;
  transformations?: Transformation[];
}

export interface CharacterMeta {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export interface CharacterLinks {
  first: string;
  previous: string;
  next: string;
  last: string;
}

export interface CharacterResponse {
  items: Character[];
  meta: CharacterMeta;
  links: CharacterLinks;
}
