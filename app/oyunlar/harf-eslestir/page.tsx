'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const harfCiftleri = [
  { buyuk: 'A', kucuk: 'a', id: 1 },
  { buyuk: 'E', kucuk: 'e', id: 2 },
  { buyuk: 'İ', kucuk: 'i', id: 3 },
  { buyuk: 'O', kucuk: 'o', id: 4 },
  { buyuk: 'M', kucuk: 'm', id: 5 },
  { buyuk: 'B', kucuk: 'b', id: 6 },
  { buyuk: 'L', kucuk: 'l', id: 7 },
  { buyuk: 'K', kucuk: 'k', id: 8 }
];

export default function HarfEslestirPage() {
  const [buyukHarfler, setBuyukHarfler] = useState<any[]>([]);
  const [kucukHarfler, setKucukHarfler] = useState<any[]>([]);
  const [seciliBuyuk, setSeciliBuyuk] = useState<number | null>(null);
  const [seciliKucuk, setSeciliKucuk] = useState<number | null>(null);
  const [eslestirilmis, setEstlestirilmis] = useState<number[]>([]);
  const [hatalilar, setHatalilar] = useState<{buyuk: number, kucuk: number} | null>(null);

  useEffect(() => {
    // Harfleri karıştır
    const karisikBuyuk = [...harfCiftleri].sort(() => Math.random() - 0.5);
    const karisikKucuk = [...harfCiftleri].sort(() => Math.random() - 0.5);
    setBuyukHarfler(karisikBuyuk);
    setKucukHarfler(karisikKucuk);
  }, []);

  useEffect(() => {
    if (seciliBuyuk !== null && seciliKucuk !== null) {
      // Eşleşme kontrolü
      const buyukHarf = buyukHarfler.find(h => h.id === seciliBuyuk);
      const kucukHarf = kucukHarfler.find(h => h.id === seciliKucuk);

      if (buyukHarf && kucukHarf && buyukHarf.id === kucukHarf.id) {
        // Doğru eşleşme
        setEstlestirilmis([...eslestirilmis, buyukHarf.id]);
        setSeciliBuyuk(null);
        setSeciliKucuk(null);
        setHatalilar(null);
      } else {
        // Yanlış eşleşme
        setHatalilar({ buyuk: seciliBuyuk, kucuk: seciliKucuk });
        setTimeout(() => {
          setSeciliBuyuk(null);
          setSeciliKucuk(null);
          setHatalilar(null);
        }, 1000);
      }
    }
  }, [seciliBuyuk, seciliKucuk]);

  const yenidenBasla = () => {
    const karisikBuyuk = [...harfCiftleri].sort(() => Math.random() - 0.5);
    const karisikKucuk = [...harfCiftleri].sort(() => Math.random() - 0.5);
    setBuyukHarfler(karisikBuyuk);
    setKucukHarfler(karisikKucuk);
    setSeciliBuyuk(null);
    setSeciliKucuk(null);
    setEstlestirilmis([]);
    setHatalilar(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-blue-300">
        <div className="container mx-auto px-4 py-6">
          <Link href="/oyunlar" className="inline-block mb-4 text-blue-600 hover:text-blue-800">
            ← Oyunlara Dön
          </Link>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            🔤 Harf Eşleştir
          </h1>
          <p className="text-center text-gray-600 mt-2 text-lg">
            Büyük ve küçük harfleri eşleştir!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* İlerleme */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                🎯 İlerleme: {eslestirilmis.length}/{harfCiftleri.length}
              </h2>
              <div className="mt-2 bg-gray-200 rounded-full h-4 w-64">
                <div 
                  className="bg-gradient-to-r from-blue-400 to-purple-500 h-4 rounded-full transition-all"
                  style={{ width: `${(eslestirilmis.length / harfCiftleri.length) * 100}%` }}
                ></div>
              </div>
            </div>
            {eslestirilmis.length === harfCiftleri.length && (
              <div className="text-6xl animate-bounce">🎉</div>
            )}
          </div>
        </div>

        {/* Oyun Alanı */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Büyük Harfler */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
              BÜYÜK HARFLER
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {buyukHarfler.map((harf) => (
                <button
                  key={`buyuk-${harf.id}`}
                  onClick={() => !eslestirilmis.includes(harf.id) && setSeciliBuyuk(harf.id)}
                  disabled={eslestirilmis.includes(harf.id)}
                  className={`h-24 text-5xl font-bold rounded-2xl transition-all ${
                    eslestirilmis.includes(harf.id)
                      ? 'bg-green-200 text-green-600 cursor-not-allowed opacity-50'
                      : seciliBuyuk === harf.id
                      ? 'bg-blue-500 text-white scale-110 shadow-xl'
                      : hatalilar?.buyuk === harf.id
                      ? 'bg-red-300 text-red-700'
                      : 'bg-blue-100 text-blue-600 hover:bg-blue-200 hover:scale-105'
                  }`}
                >
                  {harf.buyuk}
                </button>
              ))}
            </div>
          </div>

          {/* Küçük Harfler */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-3xl font-bold text-center text-purple-600 mb-6">
              küçük harfler
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {kucukHarfler.map((harf) => (
                <button
                  key={`kucuk-${harf.id}`}
                  onClick={() => !eslestirilmis.includes(harf.id) && setSeciliKucuk(harf.id)}
                  disabled={eslestirilmis.includes(harf.id)}
                  className={`h-24 text-5xl font-bold rounded-2xl transition-all ${
                    eslestirilmis.includes(harf.id)
                      ? 'bg-green-200 text-green-600 cursor-not-allowed opacity-50'
                      : seciliKucuk === harf.id
                      ? 'bg-purple-500 text-white scale-110 shadow-xl'
                      : hatalilar?.kucuk === harf.id
                      ? 'bg-red-300 text-red-700'
                      : 'bg-purple-100 text-purple-600 hover:bg-purple-200 hover:scale-105'
                  }`}
                >
                  {harf.kucuk}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Kontroller */}
        <div className="flex justify-center gap-4">
          <button
            onClick={yenidenBasla}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
          >
            🔄 Yeniden Başla
          </button>
        </div>

        {/* Tebrikler */}
        {eslestirilmis.length === harfCiftleri.length && (
          <div className="mt-8 bg-gradient-to-r from-yellow-100 to-green-100 rounded-3xl p-8 text-center shadow-lg border-4 border-green-300">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              🎉 Tebrikler! Tüm Harfleri Eşleştirdin! 🎉
            </h2>
            <p className="text-xl text-gray-700">
              Artık büyük ve küçük harfleri çok iyi biliyorsun! 🏆
            </p>
          </div>
        )}

        {/* İpuçları */}
        <div className="mt-8 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            💡 Nasıl Oynanır?
          </h2>
          <div className="space-y-3 text-gray-700 text-lg">
            <p>1️⃣ Sol taraftan bir BÜYÜK harf seç</p>
            <p>2️⃣ Sağ taraftan eşleşen küçük harfi seç</p>
            <p>3️⃣ Doğru eşleştirme yaptığında harfler yeşil olur ✅</p>
            <p>4️⃣ Yanlış seçersen kırmızı görünür ve tekrar deneyebilirsin ❌</p>
            <p>5️⃣ Tüm harfleri eşleştir ve kazanarak tamamla! 🎯</p>
          </div>
        </div>
      </main>
    </div>
  );
}
