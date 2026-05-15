'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { kelimeler } from '../../data/kelimeler';
import { kategoriler } from '../../data/kategoriler';

export default function KelimeDetayPage() {
  const params = useParams();
  const id = Number(params.id);
  
  const kelime = kelimeler.find(k => k.id === id);
  
  if (!kelime) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Kelime Bulunamadı 😢</h1>
          <Link href="/" className="text-blue-600 underline">Ana Sayfaya Dön</Link>
        </div>
      </div>
    );
  }

  const kategori = kategoriler.find(k => k.id === kelime.kategori);
  const digerKelimeler = kelimeler.filter(k => k.kategori === kelime.kategori && k.id !== kelime.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-orange-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="inline-block mb-4 text-orange-600 hover:text-orange-800 font-semibold">
            ← Tüm Kelimelere Dön
          </Link>
          <div className="flex items-center justify-center gap-4">
            <span className="text-6xl">{kategori?.icon}</span>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              {kelime.ad}
            </h1>
            <span className="text-6xl">{kategori?.icon}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Kategori Badge */}
        <div className="flex justify-center mb-6">
          <span className={`${kategori?.renk} px-6 py-3 rounded-full font-semibold text-gray-800 shadow-lg`}>
            {kategori?.icon} {kategori?.ad}
          </span>
        </div>

        {/* Ana İçerik Kartı */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-orange-200 mb-8">
          {/* Görsel Alan */}
          <div className="relative h-80 bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center">
            <div className="text-9xl">
              {kelime.emoji || kategori?.icon}
            </div>
          </div>

          {/* İçerik */}
          <div className="p-8 space-y-6">
            {/* Tanım */}
            <div className="bg-blue-50 rounded-3xl p-6 border-l-8 border-blue-400">
              <h2 className="text-2xl font-bold text-blue-700 mb-3 flex items-center gap-2">
                📚 Anlamı
              </h2>
              <p className="text-xl text-gray-800 leading-relaxed">
                {kelime.tanim}
              </p>
            </div>

            {/* Örnek Cümle */}
            <div className="bg-green-50 rounded-3xl p-6 border-l-8 border-green-400">
              <h2 className="text-2xl font-bold text-green-700 mb-3 flex items-center gap-2">
                💬 Cümlede Kullanımı
              </h2>
              <p className="text-xl text-gray-800 italic">
                "{kelime.ornekCumle}"
              </p>
            </div>

            {/* Mini Hikaye */}
            <div className="bg-purple-50 rounded-3xl p-6 border-l-8 border-purple-400">
              <h2 className="text-2xl font-bold text-purple-700 mb-3 flex items-center gap-2">
                📖 Hikayeyle Öğren
              </h2>
              <p className="text-lg text-gray-800 leading-relaxed">
                {kelime.miniHikaye}
              </p>
            </div>

            {/* Ebeveyn Notu */}
            <div className="bg-yellow-50 rounded-3xl p-6 border-2 border-dashed border-yellow-500">
              <h2 className="text-xl font-bold text-yellow-800 mb-3 flex items-center gap-2">
                👨‍👩‍👧 Birlikte Konuşalım
              </h2>
              <p className="text-lg text-gray-700">
                {kelime.ebeveynNotu}
              </p>
            </div>

            {/* Görsel Betimleme - AI için */}
            <div className="bg-pink-50 rounded-3xl p-6 border-l-8 border-pink-400">
              <h2 className="text-xl font-bold text-pink-700 mb-3 flex items-center gap-2">
                🎨 Görsel Tarifi (AI için)
              </h2>
              <p className="text-sm text-gray-600 italic">
                {kelime.gorselBetimleme}
              </p>
            </div>
          </div>
        </div>

        {/* Diğer Kelimeler */}
        {digerKelimeler.length > 0 && (
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
              {kategori?.icon} Bu Kategoriden Diğer Kelimeler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {digerKelimeler.map(k => (
                <Link key={k.id} href={`/kelime/${k.id}`}>
                  <div className="bg-gradient-to-br from-orange-100 to-pink-100 rounded-2xl p-6 text-center hover:shadow-lg transition-all cursor-pointer transform hover:scale-105">
                    <div className="text-4xl mb-2">{kategori?.icon}</div>
                    <h3 className="text-xl font-bold text-gray-800">{k.ad}</h3>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{k.tanim}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
