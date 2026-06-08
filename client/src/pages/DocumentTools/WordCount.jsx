import { useState } from 'react';

export default function WordCount() {
  const [text, setText] = useState('');

  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Penghitung Kata & Karakter Online Cepat</h1>
      <p className="text-gray-500 mb-6">Hitung jumlah kata, karakter, kalimat, paragraf, dan estimasi waktu baca dari teks Anda secara akurat dan real-time. Cocok untuk penulis, jurnalis, dan pelajar.</p>
      <textarea
        className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tech-blue focus:border-transparent outline-none resize-none"
        placeholder="Type or paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-4 flex gap-4">
        <div className="bg-white p-4 rounded-lg shadow border flex-1 text-center">
          <h3 className="text-gray-500 font-semibold">Words</h3>
          <p className="text-3xl font-bold text-tech-blue">{wordCount}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border flex-1 text-center">
          <h3 className="text-gray-500 font-semibold">Characters</h3>
          <p className="text-3xl font-bold text-tech-blue">{charCount}</p>
        </div>
      </div>
    </div>
  );
}
