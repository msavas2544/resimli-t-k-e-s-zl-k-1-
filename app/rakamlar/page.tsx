'use client';

import { useState } from 'react';
import Link from 'next/link';
import { rakamlar } from '../data/rakamlar';

export default function RakamlarPage() {
  const [secilenRakam, setSecilenRakam] = useState(0);

  const rakam = rakamlar[secilenRakam];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 via-orange-50 to-yellow-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-orange-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/oyunlar" className="inline-block mb-4 text-orange-600 hover:text-orange-800">
            ← Oyunlara Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            🔢 Rakamları Öğrenelim
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            1\'den 10\'a kadar sayıları öğren!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Rakam Seçici */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
            Hangi rakamı öğrenmek istersin?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {rakamlar.map((r, index) => (
              <button
                key={r.id}
                onClick={() => setSecilenRakam(index)}
                className={`w-16 h-16 text-3xl font-bold rounded-2xl transition-all ${
                  index === secilenRakam
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white scale-125 shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {r.rakam}
              </button>
            ))}
          </div>
        </div>

        {/* Ana Rakam Gösterimi */}
        <div className={`${rakam.renk} rounded-3xl p-12 shadow-2xl mb-8 border-4 border-white`}>
          <div className="text-center">
            <div className="text-9xl font-bold text-gray-800 mb-4">
              {rakam.rakam}
            </div>
            <div className="text-7xl mb-4">{rakam.emoji}</div>
            <div className="text-5xl font-bold text-gray-700 mb-6">
              {rakam.yazilis}
            </div>
            <div className="text-3xl text-gray-600">
              {rakam.yazilis.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Örnekler */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            ✨ {rakam.rakam} Tane Nesneler
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {rakam.ornekler.map((ornek, index) => (
              <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                <div className="text-center text-2xl font-semibold text-gray-700">
                  {ornek}
                </div>
                <div className="flex justify-center gap-2 mt-4">
                  {Array.from({ length: parseInt(rakam.rakam) }).map((_, i) => (
                    <div key={i} className="text-4xl">
                      {index === 0 ? '🍎' : index === 1 ? '✏️' : index === 2 ? '⚽' : '📚'}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sayma Pratiği */}
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl p-8 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            🎯 Sayalım!
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {Array.from({ length: parseInt(rakam.rakam) }).map((_, i) => (
              <div
                key={i}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl font-bold text-orange-600 shadow-lg"
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className="text-center mt-6 text-3xl font-bold text-gray-800">
            {Array.from({ length: parseInt(rakam.rakam) }).map((_, i) => (i + 1)).join(', ')} = {rakam.rakam} ({rakam.yazilis})
          </div>
        </div>

        {/* Yazma Pratiği */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            ✍️ Rakamı Yaz
          </h2>
          <div className="flex justify-center">
            <div className="text-center">
              <div className="text-9xl font-bold text-gray-300 mb-4 select-none" style={{ fontFamily: 'Arial, sans-serif' }}>
                {rakam.rakam}
              </div>
              <p className="text-gray-600 text-lg">
                👆 Bu rakamın şeklini takip et ve deftere yaz!
              </p>
            </div>
          </div>
        </div>

        {/* Navigasyon */}
        <div className="flex justify-center gap-4">
          {secilenRakam > 0 && (
            <button
              onClick={() => setSecilenRakam(secilenRakam - 1)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
            >
              ← Önceki
            </button>
          )}
          {secilenRakam < rakamlar.length - 1 && (
            <button
              onClick={() => setSecilenRakam(secilenRakam + 1)}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
            >
              Sonraki →
            </button>
          )}
        </div>

        {/* Ebeveyn İpuçları */}
        <div className="mt-8 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            👨‍👩‍👧 Ebeveynler İçin İpuçları
          </h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                Çocuğunuzla birlikte {rakam.rakam} tane nesne sayın (oyuncak, meyve, vb.)
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                Rakamı havada parmakla çizdirin, sonra kağıda yazdırın
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                "{rakam.yazilis}" kelimesini tekrar tekrar söyletin
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                Evde {rakam.rakam} tane nesne bulmasını isteyin
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
