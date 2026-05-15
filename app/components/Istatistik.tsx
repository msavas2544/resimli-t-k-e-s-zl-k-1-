'use client';

interface IstatistikProps {
  toplamKelime: number;
  seciliKategori: string | null;
}

export default function Istatistik({ toplamKelime, seciliKategori }: IstatistikProps) {
  return (
    <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-6 shadow-lg mb-8">
      <div className="flex items-center justify-center gap-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-purple-600">{toplamKelime}</div>
          <div className="text-sm text-gray-600">Kelime</div>
        </div>
        <div className="text-5xl">📚</div>
        <div className="text-center">
          <div className="text-2xl font-bold text-pink-600">
            {seciliKategori ? 'Filtrelenmiş' : 'Tüm Kategoriler'}
          </div>
          <div className="text-sm text-gray-600">Görünüm</div>
        </div>
      </div>
    </div>
  );
}
