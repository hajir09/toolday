import { useState } from 'react';
import { RefreshCw, Copy, Check } from 'lucide-react';

const SINONIM = {
  'bagus': ['baik', 'hebat', 'luar biasa'], 'besar': ['raksasa', 'luas', 'megah'],
  'kecil': ['mungil', 'mini', 'ringkas'], 'cepat': ['sigap', 'gesit', 'kilat'],
  'membuat': ['menciptakan', 'menghasilkan', 'membangun'], 'menggunakan': ['memakai', 'memanfaatkan', 'menerapkan'],
  'sangat': ['amat', 'sungguh', 'benar-benar'], 'penting': ['krusial', 'vital', 'utama'],
  'mudah': ['gampang', 'sederhana', 'praktis'], 'sulit': ['susah', 'rumit', 'pelik'],
  'baru': ['terbaru', 'anyar', 'modern'], 'baik': ['bagus', 'apik', 'prima'],
  'melihat': ['memandang', 'mengamati', 'menyaksikan'], 'berkata': ['menuturkan', 'mengucapkan', 'berujar'],
  'senang': ['gembira', 'bahagia', 'riang'], 'banyak': ['berlimpah', 'melimpah', 'beragam'],
};

function paraphrase(text) {
  return text.split(/(\s+)/).map(word => {
    const lower = word.toLowerCase();
    if (SINONIM[lower]) {
      const r = SINONIM[lower][Math.floor(Math.random() * SINONIM[lower].length)];
      return word[0] === word[0].toUpperCase() ? r.charAt(0).toUpperCase() + r.slice(1) : r;
    }
    return word;
  }).join('');
}

export default function Paraphrase() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Parafrase Teks</h1>
      <p className="text-gray-500 mb-6">Ubah kalimat menjadi versi berbeda dengan makna sama menggunakan sinonim lokal.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-600 mb-2">Teks Asli</label>
          <textarea className="flex-1 min-h-[250px] p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none resize-none" placeholder="Ketik atau tempel teks..." value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-600">Hasil Parafrase</label>
            {output && <button onClick={handleCopy} className="text-sm text-tech-blue flex items-center gap-1 hover:underline">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Tersalin!' : 'Salin'}</button>}
          </div>
          <textarea readOnly className="flex-1 min-h-[250px] p-4 border border-gray-300 rounded-xl bg-gray-50 resize-none" value={output} placeholder="Hasil parafrase..." />
        </div>
      </div>
      <button onClick={() => input.trim() && setOutput(paraphrase(input))} disabled={!input.trim()} className="mt-4 w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
        <RefreshCw size={20} /> Parafrase Sekarang
      </button>
    </div>
  );
}
