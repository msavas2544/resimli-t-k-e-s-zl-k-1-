import { Oyun } from '../types/oyun';

export const oyunlar: Oyun[] = [
  {
    id: 1,
    baslik: 'Kelime Bulmaca',
    aciklama: 'Harfler arasında gizli kelimeleri bul!',
    icon: '🔍',
    url: '/oyunlar/kelime-bulmaca',
    renk: 'bg-gradient-to-br from-purple-400 to-pink-400'
  },
  {
    id: 2,
    baslik: 'Boyama Sayfaları',
    aciklama: 'Resimleri boyayarak renkleri öğren!',
    icon: '🎨',
    url: '/oyunlar/boyama',
    renk: 'bg-gradient-to-br from-yellow-400 to-orange-400'
  },
  {
    id: 3,
    baslik: 'Fark Bulma',
    aciklama: 'İki resim arasındaki farkları bul!',
    icon: '🔎',
    url: '/oyunlar/fark-bulma',
    renk: 'bg-gradient-to-br from-green-400 to-teal-400'
  },
  {
    id: 4,
    baslik: 'Harf Eşleştir',
    aciklama: 'Büyük ve küçük harfleri eşleştir!',
    icon: '🔤',
    url: '/oyunlar/harf-eslestir',
    renk: 'bg-gradient-to-br from-blue-400 to-indigo-400'
  },
  {
    id: 5,
    baslik: 'Rakamları Öğren',
    aciklama: '1\'den 10\'a kadar rakamları say!',
    icon: '🔢',
    url: '/rakamlar',
    renk: 'bg-gradient-to-br from-red-400 to-pink-400'
  },
  {
    id: 6,
    baslik: 'Hafıza Oyunu',
    aciklama: 'Kartları eşleştir ve hafızanı güçlendir!',
    icon: '🃏',
    url: '/oyunlar/hafiza',
    renk: 'bg-gradient-to-br from-cyan-400 to-blue-400'
  }
];
