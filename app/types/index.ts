// Kelime tipi tanımı
export interface Kelime {
  id: number;
  ad: string;
  tanim: string;
  ornekCumle: string;
  miniHikaye: string;
  gorselUrl: string;
  gorselBetimleme: string;
  ebeveynNotu: string;
  kategori: string;
  emoji?: string; // Her kelime için özel emoji
}

// Kategori tipi
export interface Kategori {
  id: string;
  ad: string;
  aciklama: string;
  renk: string;
  icon: string;
}
