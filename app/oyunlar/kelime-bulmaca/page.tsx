'use client';

import { useState } from 'react';
import Link from 'next/link';

const bulmacalar = [
  {
    id: 1,
    grid: [
      ['A', 'N', 'E', 'K', 'L', 'M'],
      ['R', 'N', 'L', 'İ', 'T', 'A'],
      ['A', 'E', 'M', 'A', 'P', 'S'],
      ['B', 'K', 'A', 'L', 'E', 'A'],
      ['A', 'İ', 'R', 'S', 'M', 'K'],
      ['T', 'N', 'Y', 'A', 'Ş', 'L']
    ],
    kelimeler: ['ANNE', 'ELMA', 'MASA', 'KALEM', 'INEK'],
    bulunacak: 5
  },
  {
    id: 2,
    grid: [
      ['T', 'O', 'P', 'A', 'L', 'K'],
      ['E', 'K', 'M', 'E', 'K', 'İ'],
      ['V', 'A', 'R', 'B', 'A', 'T'],
      ['Y', 'L', 'İ', 'N', 'E', 'A'],
      ['A', 'E', 'P', 'A', 'P', 'B'],
      ['S', 'M', 'U', 'M', 'O', 'A']
    ],
    kelimeler: ['TOP', 'EKMEK', 'ARABA', 'KALEM', 'İNEK'],
    bulunacak: 5
  }
];

export default function KelimeBulmacaPage() {
  const [secilenBulmaca, setSecilenBulmaca] = useState(0);
  const [bulunanKelimeler, setBulunanKelimeler] = useState<string[]>([]);
  const [secilenHucreler, setSecilenHucreler] = useState<string[]>([]);

  const bulmaca = bulmacalar[secilenBulmaca];

  const toggleHucre = (satir: number, sutun: number) => {
    const hucreId = `${satir}-${sutun}`;
    if (secilenHucreler.includes(hucreId)) {
      setSecilenHucreler(secilenHucreler.filter(h => h !== hucreId));
    } else {
      setSecilenHucreler([...secilenHucreler, hucreId]);
    }
  };

  const kelimeBul = (kelime: string) => {
    if (!bulunanKelimeler.includes(kelime)) {
      setBulunanKelimeler([...bulunanKelimeler, kelime]);
    }
  };

  const yenidenBasla = () => {
    setBulunanKelimeler([]);
    setSecilenHucreler([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-purple-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/oyunlar" className="inline-block mb-4 text-purple-600 hover:text-purple-800">
            ← Oyunlara Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            🔍 Kelime Bulmaca
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            Harfler arasında gizli kelimeleri bul!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* İlerleme */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                📊 İlerleme: {bulunanKelimeler.length}/{bulmaca.bulunacak}
              </h2>
              <div className="mt-2 bg-gray-200 rounded-full h-4 w-64">
                <div 
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-4 rounded-full transition-all"
                  style={{ width: `${(bulunanKelimeler.length / bulmaca.bulunacak) * 100}%` }}
                ></div>
              </div>
            </div>
            {bulunanKelimeler.length === bulmaca.bulunacak && (
              <div className="text-6xl animate-bounce">🎉</div>
            )}
          </div>
        </div>

        {/* Bulmaca Grid */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="flex justify-center mb-6">
            <div className="inline-grid gap-2" style={{ gridTemplateColumns: `repeat(${bulmaca.grid[0].length}, 1fr)` }}>
              {bulmaca.grid.map((satir, satirIndex) =>
                satir.map((harf, sutunIndex) => {
                  const hucreId = `${satirIndex}-${sutunIndex}`;
                  const secili = secilenHucreler.includes(hucreId);
                  return (
                    <button
                      key={hucreId}
                      onClick={() => toggleHucre(satirIndex, sutunIndex)}
                      className={`w-14 h-14 text-2xl font-bold rounded-lg transition-all ${
                        secili
                          ? 'bg-yellow-300 text-purple-700 scale-110'
                          : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                      }`}
                    >
                      {harf}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Kelimeler Listesi */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            📝 Bulunacak Kelimeler
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {bulmaca.kelimeler.map((kelime) => (
              <button
                key={kelime}
                onClick={() => kelimeBul(kelime)}
                className={`p-4 rounded-2xl font-bold text-xl transition-all ${
                  bulunanKelimeler.includes(kelime)
                    ? 'bg-green-500 text-white line-through'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                {kelime}
              </button>
            ))}
          </div>
        </div>

        {/* Kontroller */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={yenidenBasla}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
          >
            🔄 Yeniden Başla
          </button>
          {bulunanKelimeler.length === bulmaca.bulunacak && secilenBulmaca < bulmacalar.length - 1 && (
            <button
              onClick={() => {
                setSecilenBulmaca(secilenBulmaca + 1);
                yenidenBasla();
              }}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
            >
              ➡️ Sonraki Bulmaca
            </button>
          )}
        </div>

        {/* Tebrikler */}
        {bulunanKelimeler.length === bulmaca.bulunacak && (
          <div className="mt-8 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl p-8 text-center shadow-lg border-4 border-yellow-300">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              🎉 Aferin! Tüm Kelimeleri Buldun! 🎉
            </h2>
            <p className="text-xl text-gray-700">
              Harika iş çıkardın! Sen gerçek bir kelime avcısısın! 🏆
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
