export type Personnage = {
  id: number,
  name: string,
  ki: string,
  maxKi: string,
  race: string,
  gender: string,
  description: string,
  image: string,
  affiliation: string,
  deleteAt: Date | null
}

export interface ApiResponse {
  items: Personnage[],
  meta: any,
  link: any
}
