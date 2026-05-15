'use client';

import { Kelime } from '../types';
import { useState } from 'react';
import Link from 'next/link';

interface KelimeKartiProps {
  kelime: Kelime;
}

export default function KelimeKarti({ kelime }: KelimeKartiProps) {
  const [favori, setFavori] = useState(false);

  const toggleFavori = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavori(!favori);
  };

  return (
    <Link href={`/kelime/${kelime.id}`}>
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border-4 border-orange-200 relative cursor-pointer transform hover:scale-105">
        {/* Favori Butonu */}
        <button
          onClick={toggleFavori}
          className="absolute top-4 right-4 z-10 text-4xl transition-transform hover:scale-125"
        >
          {favori ? '⭐' : '☆'}
        </button>

      {/* Görsel Alanı */}
      <div className="relative h-64 bg-gradient-to-br from-yellow-100 to-orange-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-8xl">
            {kelime.emoji || (
              <>
                {kelime.kategori === 'doga' && '🌳'}
                {kelime.kategori === 'duygular' && '💖'}
                {kelime.kategori === 'gelecek' && '🚀'}
                {kelime.kategori === 'aile' && '👨‍👩‍👧‍👦'}
                {kelime.kategori === 'hayvanlar' && '🦁'}
                {kelime.kategori === 'yiyecek' && '🍎'}
                {kelime.kategori === 'spor' && '⚽'}
                {kelime.kategori === 'sanat' && '🎨'}
              </>
            )}
          </div>
        </div>
      </div>

      {/* İçerik Alanı */}
      <div className="p-6 space-y-4">
        {/* Kelime Başlığı */}
        <h2 className="text-4xl font-bold text-orange-600 text-center">
          {kelime.ad}
        </h2>

        {/* Tanım */}
        <div className="bg-blue-50 rounded-2xl p-4">
          <p className="text-lg text-gray-700 leading-relaxed">
            <span className="font-semibold text-blue-600">Anlamı:</span> {kelime.tanim}
          </p>
        </div>

        {/* Örnek Cümle */}
        <div className="bg-green-50 rounded-2xl p-4">
          <p className="text-lg text-gray-700 italic">
            <span className="font-semibold text-green-600">Örnek:</span> "{kelime.ornekCumle}"
          </p>
        </div>

        {/* Mini Hikaye */}
        <div className="bg-purple-50 rounded-2xl p-5 border-l-4 border-purple-400">
          <h3 className="text-xl font-bold text-purple-700 mb-2 flex items-center gap-2">
            📖 Mini Hikaye
          </h3>
          <p className="text-base text-gray-700 leading-relaxed">
            {kelime.miniHikaye}
          </p>
        </div>

        {/* Ebeveyn Notu */}
        <div className="bg-yellow-50 rounded-2xl p-4 border-2 border-dashed border-yellow-400">
          <p className="text-sm text-gray-600">
            <span className="font-bold text-yellow-700">👨‍👩‍👧 Birlikte Konuşalım:</span> {kelime.ebeveynNotu}
          </p>
        </div>
      </div>
      </div>
    </Link>
  );
}
