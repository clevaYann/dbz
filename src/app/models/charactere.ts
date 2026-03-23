export interface CharacterDetail {
  id: number
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

export interface ApiResponse {
  items: CharacterDetail[];
  meta: any;
  links: any;
}
