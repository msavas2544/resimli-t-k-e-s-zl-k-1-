'use client';

import { useState } from 'react';
import KategoriKarti from './components/KategoriKarti';
import KelimeKarti from './components/KelimeKarti';
import AramaBar from './components/AramaBar';
import Istatistik from './components/Istatistik';
import { kategoriler } from './data/kategoriler';
import { kelimeler } from './data/kelimeler';
import { deyimler } from './data/deyimler';
import { harfler } from './data/harfler';
import Link from 'next/link';

export default function Home() {
  const [secilenKategori, setSecilenKategori] = useState<string | null>(null);
  const [aramaMetni, setAramaMetni] = useState('');
  const [seciliHarf, setSeciliHarf] = useState<string>('');

  let filtrelenmisKelimeler = secilenKategori
    ? kelimeler.filter(k => k.kategori === secilenKategori)
    : kelimeler;

  // Arama filtresi
  if (aramaMetni) {
    filtrelenmisKelimeler = filtrelenmisKelimeler.filter(k =>
      k.ad.toLowerCase().includes(aramaMetni.toLowerCase()) ||
      k.tanim.toLowerCase().includes(aramaMetni.toLowerCase()) ||
      k.miniHikaye.toLowerCase().includes(aramaMetni.toLowerCase())
    );
  }

  // Harf filtresi
  if (seciliHarf) {
    filtrelenmisKelimeler = filtrelenmisKelimeler.filter(k =>
      k.ad.toLowerCase().startsWith(seciliHarf.toLowerCase())
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-orange-300">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            🌈 Resimli Renkli Sözlüğüm
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            Kelimeleri keşfet, hikayeleri oku, yeni şeyler öğren!
          </p>
          
          {/* Hızlı Erişim Menüsü */}
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <Link 
              href="/oyunlar"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all transform hover:scale-105"
            >
              🎮 Oyunlar
            </Link>
            <Link 
              href="/harfler"
              className="bg-gradient-to-r from-red-500 to-blue-500 hover:from-red-600 hover:to-blue-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all transform hover:scale-105"
            >
              🔤 Harfler (1. Sınıf)
            </Link>
            <Link 
              href="/deyimler"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all transform hover:scale-105"
            >
              🎭 Deyimler
            </Link>
            <button
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all transform hover:scale-105"
            >
              📚 Kelimelere Git
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Arama Barı */}
        <AramaBar onSearch={setAramaMetni} />

        {/* İstatistikler */}
        <Istatistik 
          toplamKelime={filtrelenmisKelimeler.length}
          seciliKategori={secilenKategori}
        />

        {/* Kategori Seçici */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={() => setSecilenKategori(null)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                secilenKategori === null
                  ? 'bg-orange-500 text-white shadow-lg scale-110'
                  : 'bg-white text-gray-700 hover:bg-orange-100'
              }`}
            >
              🌟 Tümü
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {kategoriler.map((kategori) => (
              <KategoriKarti
                key={kategori.id}
                kategori={kategori}
                onClick={() => setSecilenKategori(kategori.id)}
              />
            ))}
          </div>
        </div>

        {/* Kelime Kartları */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtrelenmisKelimeler.map((kelime) => (
            <KelimeKarti key={kelime.id} kelime={kelime} />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 bg-white rounded-3xl p-8 shadow-lg">
          <div className="text-center space-y-4">
            <p className="text-2xl font-bold text-gray-800">
              💡 Her gün yeni kelimeler öğren, hayal gücünü geliştir!
            </p>
            <div className="flex justify-center gap-6 text-sm text-gray-600 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎮</span>
                <span>6 Oyun</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔢</span>
                <span>10 Rakam</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔤</span>
                <span>28 Harf</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">📚</span>
                <span>{kelimeler.length} Kelime</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎭</span>
                <span>{deyimler.length} Deyim</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                <span>{kategoriler.length} Kategori</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 pt-4">
              Resimli Renkli Sözlük - Çocuklar için eğlenceli Türkçe öğrenme uygulaması
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
