// Rakam tipi
export interface Rakam {
  id: number;
  rakam: string;
  yazilis: string;
  ornekler: string[];
  emoji: string;
  renk: string;
}

// Oyun tipi
export interface Oyun {
  id: number;
  baslik: string;
  aciklama: string;
  icon: string;
  url: string;
  renk: string;
}
