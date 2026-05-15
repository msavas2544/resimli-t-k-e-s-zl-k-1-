'use client';

import { Deyim } from '../types/deyim';

interface DeyimKartiProps {
  deyim: Deyim;
}

export default function DeyimKarti({ deyim }: DeyimKartiProps) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border-4 border-purple-200">
      {/* Başlık Alanı */}
      <div className="bg-gradient-to-r from-purple-400 to-pink-400 p-6">
        <div className="text-center">
          <div className="text-5xl mb-2">{deyim.gorselIpucu}</div>
          <h2 className="text-3xl font-bold text-white">
            {deyim.deyim}
          </h2>
        </div>
      </div>

      {/* İçerik Alanı */}
      <div className="p-6 space-y-4">
        {/* Anlam */}
        <div className="bg-purple-50 rounded-2xl p-4">
          <p className="text-lg text-gray-700 leading-relaxed">
            <span className="font-semibold text-purple-600">Anlamı:</span> {deyim.anlam}
          </p>
        </div>

        {/* Örnek Cümle */}
        <div className="bg-pink-50 rounded-2xl p-4">
          <p className="text-lg text-gray-700 italic">
            <span className="font-semibold text-pink-600">Örnek:</span> "{deyim.ornek}"
          </p>
        </div>

        {/* Hikaye */}
        <div className="bg-blue-50 rounded-2xl p-5 border-l-4 border-blue-400">
          <h3 className="text-xl font-bold text-blue-700 mb-2 flex items-center gap-2">
            📖 Hikaye
          </h3>
          <p className="text-base text-gray-700 leading-relaxed">
            {deyim.hikaye}
          </p>
        </div>
      </div>
    </div>
  );
}
