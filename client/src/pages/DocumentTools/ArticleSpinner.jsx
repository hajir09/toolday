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
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Article Spinner Bahasa Indonesia Gratis | Toolday</h1>
      <p className="text-gray-500 mb-6">
        Tulis ulang artikel Anda dengan cepat menggunakan Article Spinner. Ubah sinonim dan struktur kalimat untuk menghasilkan konten unik yang SEO friendly dan lolos uji plagiasi. 
        Gunakan format <code className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-mono font-bold">{'{kata1|kata2|kata3}'}</code>. 
        Sistem akan secara acak memilih satu kata dari dalam kurung kurawal.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2">Format Spintax (Gunakan kurung kurawal)</label>
          <textarea 
            className="flex-1 min-h-[250px] p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none resize-none shadow-sm text-sm font-mono leading-relaxed bg-white" 
            placeholder="Contoh penulisan yang benar:&#10;{Halo|Hai|Hey} semua! Hari ini cuaca sangat {cerah|bagus|indah}. Saya merasa sangat {senang|gembira|bahagia}." 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
          />
        </div>
        
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-700">Hasil Acak (Spin)</label>
            {output && (
              <button onClick={handleCopy} className="text-xs font-semibold px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center gap-1.5 transition-colors">
                {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                {copied ? 'Tersalin!' : 'Salin Teks'}
              </button>
            )}
          </div>
          <textarea 
            readOnly 
            className="flex-1 min-h-[250px] p-4 border border-gray-200 rounded-2xl bg-gray-50 shadow-sm text-sm resize-none" 
            value={output} 
            placeholder="Klik 'Spin Artikel' untuk melihat hasilnya..." 
          />
        </div>
      </div>
      
      <button 
        onClick={() => input.trim() && setOutput(spinText(input))} 
        disabled={!input.trim()} 
        className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Shuffle size={20} /> Putar / Spin Artikel
      </button>
    </div>
  );
}
