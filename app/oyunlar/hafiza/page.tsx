'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const kartlar = [
  { id: 1, simge: '🍎', ad: 'Elma' },
  { id: 2, simge: '🚗', ad: 'Araba' },
  { id: 3, simge: '🏠', ad: 'Ev' },
  { id: 4, simge: '⚽', ad: 'Top' },
  { id: 5, simge: '📚', ad: 'Kitap' },
  { id: 6, simge: '🌸', ad: 'Çiçek' },
  { id: 7, simge: '🐱', ad: 'Kedi' },
  { id: 8, simge: '🌞', ad: 'Güneş' }
];

interface Kart {
  id: number;
  simge: string;
  ad: string;
  eslesmisId: number;
  acik: boolean;
}

export default function HafizaOyunuPage() {
  const [oyunKartlari, setOyunKartlari] = useState<Kart[]>([]);
  const [secilenKartlar, setSecilenKartlar] = useState<number[]>([]);
  const [eslesenler, setEslesenler] = useState<number[]>([]);
  const [hamle, setHamle] = useState(0);

  useEffect(() => {
    oyunuBaslat();
  }, []);

  const oyunuBaslat = () => {
    // Kartları çiftleştir ve karıştır
    const ciftKartlar: Kart[] = [];
    kartlar.forEach((kart, index) => {
      ciftKartlar.push({
        ...kart,
        eslesmisId: `${kart.id}-1` as any,
        acik: false
      });
      ciftKartlar.push({
        ...kart,
        eslesmisId: `${kart.id}-2` as any,
        acik: false
      });
    });

    // Karıştır
    const karisikKartlar = ciftKartlar.sort(() => Math.random() - 0.5);
    setOyunKartlari(karisikKartlar);
    setSecilenKartlar([]);
    setEslesenler([]);
    setHamle(0);
  };

  const kartiAc = (index: number) => {
    if (secilenKartlar.length === 2) return;
    if (secilenKartlar.includes(index)) return;
    if (eslesenler.includes(index)) return;

    const yeniSecilenler = [...secilenKartlar, index];
    setSecilenKartlar(yeniSecilenler);

    if (yeniSecilenler.length === 2) {
      setHamle(hamle + 1);
      const [ilk, ikinci] = yeniSecilenler;
      
      if (oyunKartlari[ilk].id === oyunKartlari[ikinci].id) {
        // Eşleşti!
        setTimeout(() => {
          setEslesenler([...eslesenler, ilk, ikinci]);
          setSecilenKartlar([]);
        }, 500);
      } else {
        // Eşleşmedi
        setTimeout(() => {
          setSecilenKartlar([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-50 to-purple-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-cyan-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/oyunlar" className="inline-block mb-4 text-cyan-600 hover:text-cyan-800">
            ← Oyunlara Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
            🃏 Hafıza Oyunu
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            Kartları eşleştir, hafızanı güçlendir!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* İstatistikler */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                🎯 Eşleşen: {eslesenler.length / 2}/{kartlar.length}
              </h2>
              <div className="mt-2 bg-gray-200 rounded-full h-4 w-64">
                <div 
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-4 rounded-full transition-all"
                  style={{ width: `${(eslesenler.length / (kartlar.length * 2)) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">{hamle}</div>
              <div className="text-sm text-gray-600">Hamle</div>
            </div>
          </div>
        </div>

        {/* Oyun Tahtası */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="grid grid-cols-4 gap-4">
            {oyunKartlari.map((kart, index) => {
              const acik = secilenKartlar.includes(index) || eslesenler.includes(index);
              const eslesti = eslesenler.includes(index);

              return (
                <button
                  key={index}
                  onClick={() => kartiAc(index)}
                  disabled={eslesti}
                  className={`h-32 rounded-2xl font-bold text-5xl transition-all transform ${
                    eslesti
                      ? 'bg-green-200 cursor-not-allowed opacity-50'
                      : acik
                      ? 'bg-blue-100 scale-105'
                      : 'bg-gradient-to-br from-purple-400 to-pink-400 hover:scale-105 cursor-pointer'
                  }`}
                >
                  {acik ? kart.simge : '?'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kontroller */}
        <div className="flex justify-center">
          <button
            onClick={oyunuBaslat}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
          >
            🔄 Yeni Oyun
          </button>
        </div>

        {/* Tebrikler */}
        {eslesenler.length === kartlar.length * 2 && (
          <div className="mt-8 bg-gradient-to-r from-yellow-100 to-green-100 rounded-3xl p-8 text-center shadow-lg border-4 border-green-300">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              🎉 Tebrikler! Tüm Kartları Eşleştirdin! 🎉
            </h2>
            <p className="text-xl text-gray-700">
              {hamle} hamlede başardın! Hafızan çok güçlü! 🏆
            </p>
          </div>
        )}

        {/* İpuçları */}
        <div className="mt-8 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            💡 Nasıl Oynanır?
          </h2>
          <div className="space-y-3 text-gray-700 text-lg">
            <p>1️⃣ İki kart aç ve ne olduklarını hatırla</p>
            <p>2️⃣ Aynı kartları bulmaya çalış</p>
            <p>3️⃣ İki aynı kart açarsan, onlar açık kalır ✅</p>
            <p>4️⃣ Farklı kartlarsa kapanır ve tekrar denersin</p>
            <p>5️⃣ Tüm kartları eşleştir ve kazanarak tamamla! 🎯</p>
          </div>
        </div>
      </main>
    </div>
  );
}
