import { useState } from 'react';
import { Shuffle, Copy, Check } from 'lucide-react';

function spinText(text) {
  return text.replace(/\{([^}]+)\}/g, (_, group) => {
    const opts = group.split('|');
    return opts[Math.floor(Math.random() * opts.length)];
  });
}

export default function ArticleSpinner() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Artikel Spinner</h1>
      <p className="text-gray-500 mb-6">Putar artikel menggunakan spin syntax {'{a|b|c}'} untuk variasi konten unik.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-600 mb-2">Teks Input</label>
          <textarea className="flex-1 min-h-[250px] p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none resize-none font-mono text-sm" placeholder='Contoh: {Halo|Hai|Hey} dunia {indah|cantik}!' value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-600">Hasil Spin</label>
            {output && <button onClick={handleCopy} className="text-sm text-tech-blue flex items-center gap-1 hover:underline">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Tersalin!' : 'Salin'}</button>}
          </div>
          <textarea readOnly className="flex-1 min-h-[250px] p-4 border border-gray-300 rounded-xl bg-gray-50 resize-none" value={output} placeholder="Hasil spin..." />
        </div>
      </div>
      <button onClick={() => input.trim() && setOutput(spinText(input))} disabled={!input.trim()} className="mt-4 w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
        <Shuffle size={20} /> Spin Artikel
      </button>
    </div>
  );
}
