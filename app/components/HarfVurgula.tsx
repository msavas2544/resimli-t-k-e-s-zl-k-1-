'use client';

interface HarfVurgulaProps {
  metin: string;
  vurgulanacakHarf: string;
  renkSinifi?: string;
}

export default function HarfVurgula({ metin, vurgulanacakHarf, renkSinifi = 'text-red-600' }: HarfVurgulaProps) {
  const harfBuyuk = vurgulanacakHarf.toLocaleUpperCase('tr-TR');
  const harfKucuk = vurgulanacakHarf.toLocaleLowerCase('tr-TR');
  
  const vurgulanmisMetin = metin.split('').map((karakter, index) => {
    const karakterBuyuk = karakter.toLocaleUpperCase('tr-TR');
    const karakterKucuk = karakter.toLocaleLowerCase('tr-TR');
    
    if (karakterBuyuk === harfBuyuk || karakterKucuk === harfKucuk) {
      return (
        <span key={index} className={`${renkSinifi} font-bold text-2xl bg-yellow-100 px-1 rounded`}>
          {karakter}
        </span>
      );
    }
    return <span key={index}>{karakter}</span>;
  });

  return <div className="text-xl leading-relaxed">{vurgulanmisMetin}</div>;
}
