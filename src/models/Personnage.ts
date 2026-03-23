export interface Personnage {
  id: number;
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
  items: Personnage[];
  meta: any;
  links: any;
}
