'use client';

import Link from 'next/link';
import { oyunlar } from '../data/oyunlar';

export default function OyunlarPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-purple-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="inline-block mb-4 text-purple-600 hover:text-purple-800">
            ← Ana Sayfaya Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            🎮 Eğlenceli Oyunlar
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            Oynayarak öğren, eğlenerek büyü!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Bilgilendirme */}
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl p-6 mb-8 shadow-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ✨ Cepte Okul - Oyunlarla Öğren!
            </h2>
            <p className="text-gray-700 text-lg">
              Her oyun farklı bir beceri geliştirir. Hadi oynamaya başla! 🚀
            </p>
          </div>
        </div>

        {/* Oyun Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {oyunlar.map((oyun) => (
            <Link key={oyun.id} href={oyun.url}>
              <div className={`${oyun.renk} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105 border-4 border-white`}>
                <div className="text-center text-white">
                  <div className="text-8xl mb-4">{oyun.icon}</div>
                  <h2 className="text-3xl font-bold mb-3">{oyun.baslik}</h2>
                  <p className="text-lg opacity-90">{oyun.aciklama}</p>
                  <div className="mt-6 bg-white bg-opacity-30 rounded-full py-3 px-6 font-bold">
                    Oyna! →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Faydaları */}
        <div className="mt-12 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            🎯 Oyunların Faydaları
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-purple-50 rounded-2xl">
              <div className="text-5xl mb-3">🧠</div>
              <h3 className="font-bold text-xl mb-2">Zihin Gelişimi</h3>
              <p className="text-gray-600">Hafıza, dikkat ve problem çözme becerileri</p>
            </div>
            <div className="text-center p-6 bg-pink-50 rounded-2xl">
              <div className="text-5xl mb-3">👁️</div>
              <h3 className="font-bold text-xl mb-2">Görsel Algı</h3>
              <p className="text-gray-600">Şekil tanıma ve görsel hafıza güçlenir</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-2xl">
              <div className="text-5xl mb-3">✍️</div>
              <h3 className="font-bold text-xl mb-2">El Becerisi</h3>
              <p className="text-gray-600">Motor beceriler ve koordinasyon gelişir</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
