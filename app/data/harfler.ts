import { Harf } from '../types/harf';

export const harfler: Harf[] = [
  // SESLİ HARFLER
  {
    id: 1,
    harf: 'A',
    buyukHarf: 'A',
    kucukHarf: 'a',
    sesli: true,
    ornekKelimeler: ['araba', 'ağaç', 'anne', 'ayı', 'armut', 'ada', 'ayna', 'açık'],
    renkKodu: 'text-red-600',
    hikaye: 'A harfi çok önemli bir harftir. Anne kelimesi A harfi ile başlar. Ağaç, araba, armut... Hepsi A ile başlar!',
    ses: '🔊 AAAA'
  },
  {
    id: 2,
    harf: 'E',
    buyukHarf: 'E',
    kucukHarf: 'e',
    sesli: true,
    ornekKelimeler: ['el', 'ev', 'elma', 'etek', 'ekmek', 'erik', 'else', 'eski'],
    renkKodu: 'text-red-600',
    hikaye: 'E harfi de sesli bir harftir. El, ev, elma... E ile başlayan ne çok güzel kelime var!',
    ses: '🔊 EEEE'
  },
  {
    id: 3,
    harf: 'İ',
    buyukHarf: 'İ',
    kucukHarf: 'i',
    sesli: true,
    ornekKelimeler: ['ip', 'inek', 'iğne', 'iki', 'ışık', 'ilk', 'iyi', 'ince'],
    renkKodu: 'text-red-600',
    hikaye: 'İ harfi noktalı güzel bir harftir. İp, inek, iğne... Hepsi İ ile başlar!',
    ses: '🔊 İİİİ'
  },
  {
    id: 4,
    harf: 'O',
    buyukHarf: 'O',
    kucukHarf: 'o',
    sesli: true,
    ornekKelimeler: ['oda', 'okul', 'oyun', 'ot', 'otobüs', 'orman', 'on', 'oje'],
    renkKodu: 'text-red-600',
    hikaye: 'O harfi yuvarlak bir harftir. Okul, oyun, orman... O ile ne güzel kelimeler var!',
    ses: '🔊 OOOO'
  },
  {
    id: 5,
    harf: 'U',
    buyukHarf: 'U',
    kucukHarf: 'u',
    sesli: true,
    ornekKelimeler: ['uçak', 'uslu', 'uyku', 'un', 'uzun', 'uğur', 'umut', 'usta'],
    renkKodu: 'text-red-600',
    hikaye: 'U harfi sesli harflerdendir. Uçak, uyku, uzun... U ile başlayan kelimeler!',
    ses: '🔊 UUUU'
  },
  {
    id: 6,
    harf: 'Ü',
    buyukHarf: 'Ü',
    kucukHarf: 'ü',
    sesli: true,
    ornekKelimeler: ['üç', 'üzüm', 'ütü', 'ünlü', 'üst', 'ülke', 'ünite', 'üzgün'],
    renkKodu: 'text-red-600',
    hikaye: 'Ü harfi noktalı sesli harfimizdir. Üzüm, üç, ütü... Türkçeye özel güzel harf!',
    ses: '🔊 ÜÜÜÜ'
  },
  {
    id: 7,
    harf: 'Ö',
    buyukHarf: 'Ö',
    kucukHarf: 'ö',
    sesli: true,
    ornekKelimeler: ['ördek', 'öğle', 'öğretmen', 'ödev', 'ön', 'örnek', 'öksürük', 'ölçü'],
    renkKodu: 'text-red-600',
    hikaye: 'Ö harfi noktalı güzel sesli harfimizdir. Ördek, öğretmen, ödev... Ö ile başlayan kelimeler!',
    ses: '🔊 ÖÖÖÖ'
  },
  // SESSİZ HARFLER
  {
    id: 8,
    harf: 'M',
    buyukHarf: 'M',
    kucukHarf: 'm',
    sesli: false,
    ornekKelimeler: ['masa', 'mum', 'mavi', 'maymun', 'muz', 'mantar', 'motor', 'müzik'],
    renkKodu: 'text-blue-600',
    hikaye: 'M harfi sessiz bir harftir. M harfi ile çok güzel kelimeler var. Masa, mum, mavi...',
    ses: '🔊 MMMM'
  },
  {
    id: 9,
    harf: 'B',
    buyukHarf: 'B',
    kucukHarf: 'b',
    sesli: false,
    ornekKelimeler: ['baba', 'balon', 'ben', 'bal', 'beyaz', 'bebek', 'balık', 'bisiklet'],
    renkKodu: 'text-blue-600',
    hikaye: 'B harfi sessiz harflerdendir. Baba kelimesi B ile başlar. Balon, bal, bebek...',
    ses: '🔊 BBBB'
  },
  {
    id: 10,
    harf: 'L',
    buyukHarf: 'L',
    kucukHarf: 'l',
    sesli: false,
    ornekKelimeler: ['lale', 'limon', 'lamba', 'lokum', 'liste', 'liman', 'lastik', 'leke'],
    renkKodu: 'text-blue-600',
    hikaye: 'L harfi sessiz harflerdendir. Lale, limon, lamba... L ile başlayan kelimeler!',
    ses: '🔊 LLLL'
  },
  {
    id: 11,
    harf: 'K',
    buyukHarf: 'K',
    kucukHarf: 'k',
    sesli: false,
    ornekKelimeler: ['kedi', 'kale', 'kara', 'kalem', 'kara', 'kitap', 'kol', 'kulak'],
    renkKodu: 'text-blue-600',
    hikaye: 'K harfi güçlü bir sessiz harftir. Kedi, kalem, kitap... K ile başlayan kelimeler!',
    ses: '🔊 KKKK'
  },
  {
    id: 12,
    harf: 'S',
    buyukHarf: 'S',
    kucukHarf: 's',
    sesli: false,
    ornekKelimeler: ['su', 'saat', 'sarı', 'sel', 'sis', 'sabun', 'süt', 'salon'],
    renkKodu: 'text-blue-600',
    hikaye: 'S harfi sessiz harflerdendir. Su, saat, sarı... S ile başlayan kelimeler!',
    ses: '🔊 SSSS'
  },
  {
    id: 13,
    harf: 'T',
    buyukHarf: 'T',
    kucukHarf: 't',
    sesli: false,
    ornekKelimeler: ['top', 'tuz', 'tarak', 'tavuk', 'tabak', 'tatlı', 'tepe', 'taş'],
    renkKodu: 'text-blue-600',
    hikaye: 'T harfi sessiz harflerdendir. Top, tuz, tavuk... T ile başlayan kelimeler!',
    ses: '🔊 TTTT'
  },
  {
    id: 14,
    harf: 'N',
    buyukHarf: 'N',
    kucukHarf: 'n',
    sesli: false,
    ornekKelimeler: ['ne', 'nane', 'nar', 'neden', 'nine', 'not', 'nefes', 'numara'],
    renkKodu: 'text-blue-600',
    hikaye: 'N harfi sessiz harflerdendir. Nane, nar, nine... N ile başlayan kelimeler!',
    ses: '🔊 NNNN'
  },
  {
    id: 15,
    harf: 'R',
    buyukHarf: 'R',
    kucukHarf: 'r',
    sesli: false,
    ornekKelimeler: ['renk', 'resim', 'rüya', 'rakam', 'robot', 'radyo', 'ray', 'rüzgar'],
    renkKodu: 'text-blue-600',
    hikaye: 'R harfi yuvarlanır gibi söylenen bir harftir. Renk, resim, rüya... R ile başlayan kelimeler!',
    ses: '🔊 RRRR'
  },
  {
    id: 16,
    harf: 'D',
    buyukHarf: 'D',
    kucukHarf: 'd',
    sesli: false,
    ornekKelimeler: ['dede', 'dal', 'deniz', 'dut', 'dil', 'diş', 'dost', 'defter'],
    renkKodu: 'text-blue-600',
    hikaye: 'D harfi sessiz harflerdendir. Dede, deniz, dost... D ile başlayan kelimeler!',
    ses: '🔊 DDDD'
  },
  {
    id: 17,
    harf: 'Y',
    buyukHarf: 'Y',
    kucukHarf: 'y',
    sesli: false,
    ornekKelimeler: ['yıldız', 'yağmur', 'yaprak', 'yüz', 'yol', 'yılan', 'yün', 'yer'],
    renkKodu: 'text-blue-600',
    hikaye: 'Y harfi sessiz harflerdendir. Yıldız, yağmur, yaprak... Y ile başlayan kelimeler!',
    ses: '🔊 YYYY'
  },
  {
    id: 18,
    harf: 'C',
    buyukHarf: 'C',
    kucukHarf: 'c',
    sesli: false,
    ornekKelimeler: ['cam', 'ceviz', 'ceket', 'cumhur', 'cadde', 'cevap', 'cuma', 'civciv'],
    renkKodu: 'text-blue-600',
    hikaye: 'C harfi sessiz harflerdendir. Cam, ceviz, ceket... C ile başlayan kelimeler!',
    ses: '🔊 CCCC'
  },
  {
    id: 19,
    harf: 'Ç',
    buyukHarf: 'Ç',
    kucukHarf: 'ç',
    sesli: false,
    ornekKelimeler: ['çiçek', 'çay', 'çocuk', 'çanta', 'çam', 'çorba', 'çatal', 'çilek'],
    renkKodu: 'text-blue-600',
    hikaye: 'Ç harfi Türkçeye özel sessiz harfimizdir. Çiçek, çay, çocuk... Ç ile başlayan kelimeler!',
    ses: '🔊 ÇÇÇÇ'
  },
  {
    id: 20,
    harf: 'P',
    buyukHarf: 'P',
    kucukHarf: 'p',
    sesli: false,
    ornekKelimeler: ['parmak', 'para', 'pul', 'perde', 'pencere', 'pasta', 'pazar', 'polis'],
    renkKodu: 'text-blue-600',
    hikaye: 'P harfi sessiz harflerdendir. Parmak, para, pencere... P ile başlayan kelimeler!',
    ses: '🔊 PPPP'
  },
  {
    id: 21,
    harf: 'Z',
    buyukHarf: 'Z',
    kucukHarf: 'z',
    sesli: false,
    ornekKelimeler: ['zil', 'zarf', 'zebra', 'zeytin', 'zaman', 'zor', 'zirve', 'zürafa'],
    renkKodu: 'text-blue-600',
    hikaye: 'Z harfi sessiz harflerdendir. Zil, zarf, zeytin... Z ile başlayan kelimeler!',
    ses: '🔊 ZZZZ'
  },
  {
    id: 22,
    harf: 'V',
    buyukHarf: 'V',
    kucukHarf: 'v',
    sesli: false,
    ornekKelimeler: ['vazo', 'vatan', 'vücut', 'villa', 'viraj', 'vagon', 'vezne', 'voleybol'],
    renkKodu: 'text-blue-600',
    hikaye: 'V harfi sessiz harflerdendir. Vazo, vatan, villa... V ile başlayan kelimeler!',
    ses: '🔊 VVVV'
  },
  {
    id: 23,
    harf: 'F',
    buyukHarf: 'F',
    kucukHarf: 'f',
    sesli: false,
    ornekKelimeler: ['fare', 'fidan', 'fırın', 'fener', 'futbol', 'fasulye', 'fiyat', 'fikir'],
    renkKodu: 'text-blue-600',
    hikaye: 'F harfi sessiz harflerdendir. Fare, fidan, fener... F ile başlayan kelimeler!',
    ses: '🔊 FFFF'
  },
  {
    id: 24,
    harf: 'G',
    buyukHarf: 'G',
    kucukHarf: 'g',
    sesli: false,
    ornekKelimeler: ['gül', 'gemi', 'göl', 'güneş', 'gece', 'gündüz', 'göz', 'gök'],
    renkKodu: 'text-blue-600',
    hikaye: 'G harfi sessiz harflerdendir. Gül, gemi, güneş... G ile başlayan kelimeler!',
    ses: '🔊 GGGG'
  },
  {
    id: 25,
    harf: 'Ğ',
    buyukHarf: 'Ğ',
    kucukHarf: 'ğ',
    sesli: false,
    ornekKelimeler: ['dağ', 'bağ', 'yağmur', 'eğri', 'sağlık', 'değer', 'öğretmen', 'çiğ'],
    renkKodu: 'text-blue-600',
    hikaye: 'Ğ harfi Türkçeye özel yumuşak sessiz harfimizdir. Dağ, bağ, yağmur... Ğ harfi kelimelerde kullanılır!',
    ses: '🔊 ĞĞĞĞ'
  },
  {
    id: 26,
    harf: 'H',
    buyukHarf: 'H',
    kucukHarf: 'h',
    sesli: false,
    ornekKelimeler: ['hediye', 'havuç', 'hava', 'harita', 'haber', 'hayvan', 'hasta', 'hece'],
    renkKodu: 'text-blue-600',
    hikaye: 'H harfi sessiz harflerdendir. Hediye, havuç, hayvan... H ile başlayan kelimeler!',
    ses: '🔊 HHHH'
  },
  {
    id: 27,
    harf: 'J',
    buyukHarf: 'J',
    kucukHarf: 'j',
    sesli: false,
    ornekKelimeler: ['jilet', 'jeton', 'jandarma', 'jüri', 'jimnastik', 'jeoloji', 'jet', 'jöle'],
    renkKodu: 'text-blue-600',
    hikaye: 'J harfi sessiz harflerdendir. Jilet, jeton, jimnastik... J ile başlayan kelimeler!',
    ses: '🔊 JJJJ'
  },
  {
    id: 28,
    harf: 'Ş',
    buyukHarf: 'Ş',
    kucukHarf: 'ş',
    sesli: false,
    ornekKelimeler: ['şeker', 'şapka', 'şemsiye', 'şarkı', 'şehir', 'şişe', 'şal', 'şoför'],
    renkKodu: 'text-blue-600',
    hikaye: 'Ş harfi Türkçeye özel sessiz harfimizdir. Şeker, şapka, şemsiye... Ş ile başlayan kelimeler!',
    ses: '🔊 ŞŞŞŞ'
  }
];

export const sesliHarfler = harfler.filter(h => h.sesli);
export const sessizHarfler = harfler.filter(h => !h.sesli);
