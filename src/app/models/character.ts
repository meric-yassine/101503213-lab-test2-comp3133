export interface Wand {
  wood: string;
  core: string;
  length: number | null;
}

export interface Character {
  id: string;
  name: string;
  house: string;
  image: string;
  species?: string;
  wizard?: boolean;
  ancestry?: string;
  wand?: Wand;
  actor?: string;
  gender?: string;
  alive?: boolean;
  patronus?: string;
  alternate_names?: string[];
}
