'use client';

import { useState } from 'react';
import DeyimKarti from '../components/DeyimKarti';
import { deyimler } from '../data/deyimler';
import Link from 'next/link';

export default function DeyimlerPage() {
  const [aramaMetni, setAramaMetni] = useState('');

  let filtrelenmisDeyimler = deyimler;

  if (aramaMetni) {
    filtrelenmisDeyimler = deyimler.filter(d =>
      d.deyim.toLowerCase().includes(aramaMetni.toLowerCase()) ||
      d.anlam.toLowerCase().includes(aramaMetni.toLowerCase())
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-purple-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="inline-block mb-4 text-purple-600 hover:text-purple-800">
            ← Ana Sayfaya Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            🎭 Deyimler ve Atasözleri
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            Türkçenin güzel ifadelerini öğren!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Arama */}
        <div className="relative max-w-2xl mx-auto mb-8">
          <input
            type="text"
            value={aramaMetni}
            onChange={(e) => setAramaMetni(e.target.value)}
            placeholder="🔍 Deyim ara... (örnek: göz kulak, el ele)"
            className="w-full px-6 py-4 text-lg rounded-full border-4 border-purple-300 focus:border-purple-500 focus:outline-none shadow-lg"
          />
        </div>

        {/* İstatistik */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-6 shadow-lg mb-8">
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">{filtrelenmisDeyimler.length}</div>
              <div className="text-sm text-gray-600">Deyim</div>
            </div>
            <div className="text-5xl">🎭</div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-600">Türkçenin Tadı</div>
              <div className="text-sm text-gray-600">Öğren ve Kullan</div>
            </div>
          </div>
        </div>

        {/* Deyim Kartları */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtrelenmisDeyimler.map((deyim) => (
            <DeyimKarti key={deyim.id} deyim={deyim} />
          ))}
        </div>

        {filtrelenmisDeyimler.length === 0 && (
          <div className="text-center py-12">
            <p className="text-2xl text-gray-500">Deyim bulunamadı 😢</p>
          </div>
        )}
      </main>
    </div>
  );
}
