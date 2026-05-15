'use client';

import { useState } from 'react';
import Link from 'next/link';

const renkler = [
  { ad: 'Kırmızı', kod: '#EF4444', emoji: '🔴' },
  { ad: 'Mavi', kod: '#3B82F6', emoji: '🔵' },
  { ad: 'Yeşil', kod: '#22C55E', emoji: '🟢' },
  { ad: 'Sarı', kod: '#FBBF24', emoji: '🟡' },
  { ad: 'Mor', kod: '#A855F7', emoji: '🟣' },
  { ad: 'Turuncu', kod: '#F97316', emoji: '🟠' },
  { ad: 'Pembe', kod: '#EC4899', emoji: '💗' },
  { ad: 'Kahverengi', kod: '#92400E', emoji: '🟤' }
];

const boyamaResimleri = [
  {
    id: 1,
    ad: 'Ağaç',
    emoji: '🌳',
    bolumler: ['gövde', 'yapraklar', 'toprak']
  },
  {
    id: 2,
    ad: 'Ev',
    emoji: '🏠',
    bolumler: ['çatı', 'duvarlar', 'kapı', 'pencereler']
  },
  {
    id: 3,
    ad: 'Araba',
    emoji: '🚗',
    bolumler: ['gövde', 'tekerlekler', 'camlar']
  }
];

export default function BoyamaPage() {
  const [secilenRenk, setSecilenRenk] = useState(renkler[0]);
  const [secilenResim, setSecilenResim] = useState(0);
  const [boyananBolumler, setBoyananBolumler] = useState<{[key: string]: string}>({});

  const resim = boyamaResimleri[secilenResim];

  const boyaBolum = (bolum: string) => {
    setBoyananBolumler({
      ...boyananBolumler,
      [bolum]: secilenRenk.kod
    });
  };

  const temizle = () => {
    setBoyananBolumler({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-50 to-purple-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-pink-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/oyunlar" className="inline-block mb-4 text-pink-600 hover:text-pink-800">
            ← Oyunlara Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-yellow-500 to-pink-500 bg-clip-text text-transparent">
            🎨 Boyama Sayfaları
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            Resimleri boyayarak renkleri öğren!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Resim Seçici */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
            Hangi resmi boyamak istersin?
          </h2>
          <div className="flex justify-center gap-4">
            {boyamaResimleri.map((resim, index) => (
              <button
                key={resim.id}
                onClick={() => {
                  setSecilenResim(index);
                  temizle();
                }}
                className={`px-8 py-4 rounded-2xl font-bold text-xl transition-all ${
                  index === secilenResim
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-110'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {resim.emoji} {resim.ad}
              </button>
            ))}
          </div>
        </div>

        {/* Renk Paleti */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
            🎨 Renk Seç
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {renkler.map((renk) => (
              <button
                key={renk.ad}
                onClick={() => setSecilenRenk(renk)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${
                  secilenRenk.ad === renk.ad
                    ? 'scale-125 ring-4 ring-yellow-400'
                    : 'hover:scale-110'
                }`}
                style={{ backgroundColor: 'white' }}
              >
                <div 
                  className="w-16 h-16 rounded-full shadow-lg"
                  style={{ backgroundColor: renk.kod }}
                ></div>
                <span className="text-sm font-semibold">{renk.ad}</span>
              </button>
            ))}
          </div>
          <div className="text-center mt-4 text-xl font-bold text-gray-700">
            Seçili Renk: {secilenRenk.emoji} {secilenRenk.ad}
          </div>
        </div>

        {/* Boyama Alanı */}
        <div className="bg-white rounded-3xl p-12 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            {resim.emoji} {resim.ad}
          </h2>
          <div className="space-y-4">
            {resim.bolumler.map((bolum) => (
              <button
                key={bolum}
                onClick={() => boyaBolum(bolum)}
                className="w-full p-8 rounded-2xl border-4 border-dashed border-gray-300 hover:border-gray-400 transition-all text-2xl font-bold"
                style={{
                  backgroundColor: boyananBolumler[bolum] || '#F3F4F6',
                  color: boyananBolumler[bolum] ? '#FFFFFF' : '#374151'
                }}
              >
                {bolum.charAt(0).toUpperCase() + bolum.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Kontroller */}
        <div className="flex justify-center gap-4">
          <button
            onClick={temizle}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
          >
            🧹 Temizle
          </button>
          {Object.keys(boyananBolumler).length === resim.bolumler.length && (
            <div className="bg-green-500 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg flex items-center gap-2">
              ✨ Tamamlandı! 🎉
            </div>
          )}
        </div>

        {/* İpuçları */}
        <div className="mt-8 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            💡 İpuçları
          </h2>
          <div className="space-y-3 text-gray-700 text-lg">
            <p>✅ Önce bir renk seç, sonra boyamak istediğin bölüme tıkla</p>
            <p>✅ İstediğin kadar renk değiştirebilirsin</p>
            <p>✅ "Temizle" butonuyla baştan başlayabilirsin</p>
            <p>✅ Tüm bölümleri boyayınca tebrik mesajı göreceksin!</p>
          </div>
        </div>
      </main>
    </div>
  );
}
