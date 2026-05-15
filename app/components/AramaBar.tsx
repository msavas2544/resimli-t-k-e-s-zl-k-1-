'use client';

import { useState } from 'react';

interface AramaBarProps {
  onSearch: (query: string) => void;
}

export default function AramaBar({ onSearch }: AramaBarProps) {
  const [aramaMetni, setAramaMetni] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAramaMetni(value);
    onSearch(value);
  };

  return (
    <div className="relative max-w-2xl mx-auto mb-8">
      <input
        type="text"
        value={aramaMetni}
        onChange={handleChange}
        placeholder="🔍 Kelime ara... (örnek: cesaret, deniz, robot)"
        className="w-full px-6 py-4 text-lg rounded-full border-4 border-orange-300 focus:border-orange-500 focus:outline-none shadow-lg"
      />
      {aramaMetni && (
        <button
          onClick={() => {
            setAramaMetni('');
            onSearch('');
          }}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      )}
    </div>
  );
}
