'use client';

import { useState } from 'react';
import HarfKarti from '../components/HarfKarti';
import { harfler, sesliHarfler, sessizHarfler } from '../data/harfler';
import Link from 'next/link';

export default function HarflerPage() {
  const [filtre, setFiltre] = useState<'hepsi' | 'sesli' | 'sessiz'>('hepsi');

  const filtrelenmisHarfler = 
    filtre === 'sesli' ? sesliHarfler :
    filtre === 'sessiz' ? sessizHarfler :
    harfler;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-purple-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="inline-block mb-4 text-purple-600 hover:text-purple-800">
            ← Ana Sayfaya Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent">
            🔤 Harfler Dünyası
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            1. Sınıf için harf öğrenme rehberi
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Filtre Butonları */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setFiltre('hepsi')}
            className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
              filtre === 'hepsi'
                ? 'bg-purple-500 text-white shadow-lg scale-110'
                : 'bg-white text-gray-700 hover:bg-purple-100'
            }`}
          >
            📚 Tüm Harfler
          </button>
          <button
            onClick={() => setFiltre('sesli')}
            className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
              filtre === 'sesli'
                ? 'bg-red-500 text-white shadow-lg scale-110'
                : 'bg-white text-gray-700 hover:bg-red-100'
            }`}
          >
            🔴 Sesli Harfler ({sesliHarfler.length})
          </button>
          <button
            onClick={() => setFiltre('sessiz')}
            className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
              filtre === 'sessiz'
                ? 'bg-blue-500 text-white shadow-lg scale-110'
                : 'bg-white text-gray-700 hover:bg-blue-100'
            }`}
          >
            🔵 Sessiz Harfler ({sessizHarfler.length})
          </button>
        </div>

        {/* Bilgilendirme */}
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl p-6 mb-8 shadow-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              📖 Nasıl Çalışır?
            </h2>
            <p className="text-gray-700 text-lg">
              Her harfe tıklayınca, o harfin örnek kelimelerde <span className="text-red-600 font-bold text-2xl bg-yellow-100 px-2 rounded">kırmızı</span> ile nasıl vurgulandığını göreceksin!
            </p>
            <p className="text-gray-600 mt-2">
              1. sınıf okuma kitapları gibi, harfleri renkli görerek öğren! 🎨
            </p>
          </div>
        </div>

        {/* İstatistik */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">{filtrelenmisHarfler.length}</div>
              <div className="text-sm text-gray-600">Harf</div>
            </div>
            <div className="text-5xl">🔤</div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-600">
                {filtre === 'hepsi' ? 'Tümü' : filtre === 'sesli' ? 'Sesli' : 'Sessiz'}
              </div>
              <div className="text-sm text-gray-600">Harf Türü</div>
            </div>
          </div>
        </div>

        {/* Harf Kartları */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filtrelenmisHarfler.map((harf) => (
            <HarfKarti key={harf.id} harf={harf} />
          ))}
        </div>

        {/* Alt Bilgi */}
        <div className="mt-12 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
            👨‍👩‍👧 Ebeveynler İçin İpuçları
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <div className="bg-red-50 rounded-2xl p-6">
              <h3 className="font-bold text-red-600 text-xl mb-2">🔴 Sesli Harfler</h3>
              <p>A, E, İ, O, U, Ü, Ö harfleridir. Kendi başına söylenebilirler. Ağzımızdan ses çıkar.</p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="font-bold text-blue-600 text-xl mb-2">🔵 Sessiz Harfler</h3>
              <p>M, B, L gibi harflerdir. Sesli harflerle birlikte söylenirler. MA, BA, LA gibi.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
