export interface Personaje {
  id: number;
  name: string;
  gender: string;
  image: string;
}

export interface ApiResponseFuturama {
  items: Personaje[];
}