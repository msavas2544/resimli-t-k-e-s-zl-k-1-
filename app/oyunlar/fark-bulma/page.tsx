'use client';

import { useState } from 'react';
import Link from 'next/link';

const resimler = [
  {
    id: 1,
    ad: 'Bahçe',
    sol: ['🌳', '🌸', '☀️', '🦋', '🌷'],
    sag: ['🌳', '🌸', '☀️', '🦋', '🌺'], // Fark: 🌷 -> 🌺
    farkIndex: 4,
    aciklama: 'Çiçek farklı!'
  },
  {
    id: 2,
    ad: 'Hayvanlar',
    sol: ['🐶', '🐱', '🐭', '🐹', '🐰'],
    sag: ['🐶', '🐱', '🐼', '🐹', '🐰'], // Fark: 🐭 -> 🐼
    farkIndex: 2,
    aciklama: 'Hayvan farklı!'
  },
  {
    id: 3,
    ad: 'Meyveler',
    sol: ['🍎', '🍌', '🍊', '🍇', '🍓'],
    sag: ['🍎', '🍌', '🍊', '🍉', '🍓'], // Fark: 🍇 -> 🍉
    farkIndex: 3,
    aciklama: 'Meyve farklı!'
  }
];

export default function FarkBulmaPage() {
  const [secilenResim, setSecilenResim] = useState(0);
  const [bulunanlar, setBulunanlar] = useState<number[]>([]);
  const [deneme, setDeneme] = useState(0);

  const resim = resimler[secilenResim];

  const farkiBul = (index: number) => {
    setDeneme(deneme + 1);
    if (index === resim.farkIndex && !bulunanlar.includes(secilenResim)) {
      setBulunanlar([...bulunanlar, secilenResim]);
    }
  };

  const sonrakiResim = () => {
    if (secilenResim < resimler.length - 1) {
      setSecilenResim(secilenResim + 1);
    }
  };

  const yenidenBasla = () => {
    setSecilenResim(0);
    setBulunanlar([]);
    setDeneme(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-teal-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-green-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/oyunlar" className="inline-block mb-4 text-green-600 hover:text-green-800">
            ← Oyunlara Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent">
            🔎 Fark Bulma Oyunu
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            İki resim arasındaki farkı bul!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* İlerleme */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                🎯 Bulunan: {bulunanlar.length}/{resimler.length}
              </h2>
              <div className="mt-2 bg-gray-200 rounded-full h-4 w-64">
                <div 
                  className="bg-gradient-to-r from-green-400 to-teal-500 h-4 rounded-full transition-all"
                  style={{ width: `${(bulunanlar.length / resimler.length) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">{deneme}</div>
              <div className="text-sm text-gray-600">Deneme</div>
            </div>
          </div>
        </div>

        {/* Resim Başlığı */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            {resim.ad} - Resim {secilenResim + 1}/{resimler.length}
          </h2>
          {bulunanlar.includes(secilenResim) && (
            <p className="text-xl text-green-600 font-bold mt-2">
              ✅ {resim.aciklama}
            </p>
          )}
        </div>

        {/* Resimler */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Sol Resim */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-center text-blue-600 mb-6">
              Resim 1
            </h3>
            <div className="grid grid-cols-5 gap-4">
              {resim.sol.map((simge, index) => (
                <div
                  key={index}
                  className="h-20 flex items-center justify-center text-5xl bg-blue-50 rounded-xl"
                >
                  {simge}
                </div>
              ))}
            </div>
          </div>

          {/* Sağ Resim - Tıklanabilir */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-center text-purple-600 mb-6">
              Resim 2
            </h3>
            <div className="grid grid-cols-5 gap-4">
              {resim.sag.map((simge, index) => (
                <button
                  key={index}
                  onClick={() => farkiBul(index)}
                  disabled={bulunanlar.includes(secilenResim)}
                  className={`h-20 flex items-center justify-center text-5xl rounded-xl transition-all ${
                    bulunanlar.includes(secilenResim) && index === resim.farkIndex
                      ? 'bg-green-200 ring-4 ring-green-500'
                      : 'bg-purple-50 hover:bg-purple-100 cursor-pointer hover:scale-110'
                  }`}
                >
                  {simge}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Kontroller */}
        <div className="flex justify-center gap-4">
          <button
            onClick={yenidenBasla}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
          >
            🔄 Baştan Başla
          </button>
          {bulunanlar.includes(secilenResim) && secilenResim < resimler.length - 1 && (
            <button
              onClick={sonrakiResim}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
            >
              ➡️ Sonraki Resim
            </button>
          )}
        </div>

        {/* Tebrikler */}
        {bulunanlar.length === resimler.length && (
          <div className="mt-8 bg-gradient-to-r from-yellow-100 to-green-100 rounded-3xl p-8 text-center shadow-lg border-4 border-green-300">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              🎉 Harika! Tüm Farkları Buldun! 🎉
            </h2>
            <p className="text-xl text-gray-700">
              {deneme} denemede tamamladın! Gözlerin çok keskin! 👀🏆
            </p>
          </div>
        )}

        {/* İpuçları */}
        <div className="mt-8 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            💡 Nasıl Oynanır?
          </h2>
          <div className="space-y-3 text-gray-700 text-lg">
            <p>1️⃣ İki resmi dikkatlice karşılaştır</p>
            <p>2️⃣ Sağ taraftaki resimde farklı olan simgeye tıkla</p>
            <p>3️⃣ Doğru simgeyi bulunca yeşil olur ✅</p>
            <p>4️⃣ Sonraki resme geç ve devam et</p>
            <p>5️⃣ Tüm farkları bul ve oyunu tamamla! 🎯</p>
          </div>
        </div>
      </main>
    </div>
  );
}
