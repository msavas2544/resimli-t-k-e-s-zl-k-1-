'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { harfler } from '../../data/harfler';
import HarfVurgula from '../../components/HarfVurgula';
import { useState } from 'react';

export default function HarfDetayPage() {
  const params = useParams();
  const harfParam = params.harf as string;
  
  const harf = harfler.find(h => 
    h.kucukHarf.toLowerCase() === harfParam.toLowerCase() ||
    h.buyukHarf.toLowerCase() === harfParam.toLowerCase()
  );
  
  const [secilenKelime, setSecilenKelime] = useState(0);

  if (!harf) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Harf Bulunamadı 😢</h1>
          <Link href="/harfler" className="text-blue-600 underline">Harflere Dön</Link>
        </div>
      </div>
    );
  }

  const bgColor = harf.sesli ? 'from-red-100 to-pink-100' : 'from-blue-100 to-purple-100';
  const textColor = harf.sesli ? 'text-red-600' : 'text-blue-600';
  const badgeColor = harf.sesli ? 'bg-red-500' : 'bg-blue-500';

  const ornekCumleler = [
    `${harf.ornekKelimeler[0]} bahçede duruyordu.`,
    `Ben ${harf.ornekKelimeler[1]} çok severim.`,
    `${harf.ornekKelimeler[2]} çok güzeldir.`,
    `${harf.ornekKelimeler[3]} her yerde bulunur.`
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgColor}`}>
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-purple-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/harfler" className="inline-block mb-4 text-purple-600 hover:text-purple-800 font-semibold">
            ← Tüm Harflere Dön
          </Link>
          <div className="flex items-center justify-center gap-6">
            <div className={`text-9xl font-bold ${textColor}`}>
              {harf.buyukHarf}
            </div>
            <div className={`text-7xl font-bold ${textColor} opacity-70`}>
              {harf.kucukHarf}
            </div>
          </div>
          <div className="text-center mt-4">
            <span className={`${badgeColor} text-white px-6 py-3 rounded-full font-semibold text-xl`}>
              {harf.sesli ? '🔴 Sesli Harf' : '🔵 Sessiz Harf'}
            </span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Ses Kutusu */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">🔊 Sesin Nasıl Çıkar?</h2>
            <div className="text-6xl mb-4">{harf.ses}</div>
            <p className="text-2xl text-gray-700 font-semibold">
              {harf.kucukHarf.toUpperCase()} - {harf.kucukHarf.toUpperCase()} - {harf.kucukHarf.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Hikaye */}
        <div className="bg-yellow-50 rounded-3xl p-8 shadow-lg mb-8 border-4 border-yellow-200">
          <h2 className="text-3xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
            📖 {harf.buyukHarf} Harfinin Hikayesi
          </h2>
          <p className="text-xl text-gray-800 leading-relaxed">
            {harf.hikaye}
          </p>
        </div>

        {/* Örnek Kelimeler - Vurgulu */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            ✨ {harf.buyukHarf} Harfini Bul!
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Kelimelerde <span className={`${textColor} font-bold text-2xl bg-yellow-100 px-2 rounded`}>{harf.buyukHarf}</span> harfini bul ve say!
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {harf.ornekKelimeler.map((kelime, index) => (
              <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                <div className="text-center mb-4">
                  <HarfVurgula 
                    metin={kelime}
                    vurgulanacakHarf={harf.kucukHarf}
                    renkSinifi={textColor}
                  />
                </div>
                <div className="text-center text-sm text-gray-600">
                  Kaç tane {harf.buyukHarf} harfi var?
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cümlede Kullanım */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            📝 Cümlede {harf.buyukHarf} Harfini Gör!
          </h2>
          
          {ornekCumleler.map((cumle, index) => (
            <div key={index} className="bg-blue-50 rounded-2xl p-6 mb-4 border-l-8 border-blue-400">
              <HarfVurgula 
                metin={cumle}
                vurgulanacakHarf={harf.kucukHarf}
                renkSinifi={textColor}
              />
            </div>
          ))}
        </div>

        {/* İnteraktif Oyun */}
        <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-3xl p-8 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-green-800 mb-4 text-center">
            🎮 Kelime Oyunu
          </h2>
          <p className="text-center text-gray-700 mb-6">
            Kelimeyi değiştir ve {harf.buyukHarf} harflerini bul!
          </p>
          <div className="flex justify-center gap-4 mb-6">
            {harf.ornekKelimeler.slice(0, 4).map((kelime, index) => (
              <button
                key={index}
                onClick={() => setSecilenKelime(index)}
                className={`px-6 py-3 rounded-full font-bold transition-all ${
                  secilenKelime === index
                    ? 'bg-green-500 text-white scale-110'
                    : 'bg-white text-gray-700 hover:bg-green-200'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-8 text-center">
            <HarfVurgula 
              metin={harf.ornekKelimeler[secilenKelime]}
              vurgulanacakHarf={harf.kucukHarf}
              renkSinifi={textColor}
            />
          </div>
        </div>

        {/* Ebeveyn İpuçları */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            👨‍👩‍👧 Ebeveynler İçin Öneriler
          </h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                Çocuğunuzun harfi parmağıyla kelimelerde işaretlemesini isteyin.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                "{harf.buyukHarf}" harfini yüksek sesle söylemesini sağlayın: {harf.ses}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                Evinizde {harf.buyukHarf} ile başlayan nesneleri birlikte bulun.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <p className="text-lg">
                {harf.buyukHarf} harfini büyük ve küçük şekilde yazmayı pratik edin.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
