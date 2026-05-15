'use client';

import { Kategori } from '../types';

interface KategoriKartiProps {
  kategori: Kategori;
  onClick: () => void;
}

export default function KategoriKarti({ kategori, onClick }: KategoriKartiProps) {
  return (
    <button
      onClick={onClick}
      className={`${kategori.renk} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-4 border-white`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="text-6xl">{kategori.icon}</div>
        <h2 className="text-2xl font-bold text-gray-800">{kategori.ad}</h2>
        <p className="text-sm text-gray-600 text-center">{kategori.aciklama}</p>
      </div>
    </button>
  );
}
