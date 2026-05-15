'use client';

import { Harf } from '../types/harf';
import Link from 'next/link';

interface HarfKartiProps {
  harf: Harf;
}

export default function HarfKarti({ harf }: HarfKartiProps) {
  const bgColor = harf.sesli ? 'bg-red-50 border-red-300' : 'bg-blue-50 border-blue-300';
  const textColor = harf.sesli ? 'text-red-600' : 'text-blue-600';

  return (
    <Link href={`/harfler/${harf.kucukHarf}`}>
      <div className={`${bgColor} border-4 rounded-3xl p-8 hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105`}>
        <div className="text-center space-y-4">
          {/* Büyük Harf */}
          <div className={`text-8xl font-bold ${textColor}`}>
            {harf.buyukHarf}
          </div>
          
          {/* Küçük Harf */}
          <div className={`text-6xl font-bold ${textColor} opacity-70`}>
            {harf.kucukHarf}
          </div>

          {/* Sesli/Sessiz */}
          <div className="text-lg font-semibold text-gray-700">
            {harf.sesli ? '🔴 Sesli Harf' : '🔵 Sessiz Harf'}
          </div>

          {/* Örnek Kelimeler */}
          <div className="text-sm text-gray-600">
            {harf.ornekKelimeler.slice(0, 3).join(', ')}
          </div>

          {/* Ses */}
          <div className="text-2xl">{harf.ses}</div>
        </div>
      </div>
    </Link>
  );
}
