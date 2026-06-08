import { useState } from 'react';
import { RefreshCw, Copy, Check, FileText } from 'lucide-react';

const SINONIM = {
  'bagus': ['baik', 'hebat', 'luar biasa'], 'besar': ['raksasa', 'luas', 'megah'],
  'kecil': ['mungil', 'mini', 'ringkas'], 'cepat': ['sigap', 'gesit', 'kilat'],
  'membuat': ['menciptakan', 'menghasilkan', 'membangun'], 'menggunakan': ['memakai', 'memanfaatkan', 'menerapkan'],
  'sangat': ['amat', 'sungguh', 'benar-benar'], 'penting': ['krusial', 'vital', 'utama'],
  'mudah': ['gampang', 'sederhana', 'praktis'], 'sulit': ['susah', 'rumit', 'pelik'],
  'baru': ['terbaru', 'anyar', 'modern'], 'baik': ['bagus', 'apik', 'prima'],
  'melihat': ['memandang', 'mengamati', 'menyaksikan'], 'berkata': ['menuturkan', 'mengucapkan', 'berujar'],
  'senang': ['gembira', 'bahagia', 'riang'], 'banyak': ['berlimpah', 'melimpah', 'beragam'],
  'orang': ['individu', 'manusia', 'insan'], 'tempat': ['lokasi', 'area', 'kawasan']
};

export default function Paraphrase() {
  const [input, setInput] = useState('');
  const [outputTokens, setOutputTokens] = useState([]);
  const [copied, setCopied] = useState(false);

  const paraphrase = () => {
    if (!input.trim()) return;
    
    const tokens = input.split(/(\s+)/).map(word => {
      const lower = word.toLowerCase();
      // Hilangkan tanda baca untuk cek sinonim
      const cleanWord = lower.replace(/[.,!?]/g, '');
      const punctuation = lower.slice(cleanWord.length); // ambil sisa tanda baca jika ada (sederhana)
      
      let matchWord = lower;
      let hasPunctuation = false;
      let punc = '';
      
      if (cleanWord && SINONIM[cleanWord]) {
         matchWord = cleanWord;
         hasPunctuation = lower !== cleanWord;
         if (hasPunctuation) {
            punc = lower.replace(cleanWord, '');
         }
      }

      if (SINONIM[matchWord]) {
        const r = SINONIM[matchWord][Math.floor(Math.random() * SINONIM[matchWord].length)];
        const replacedWord = word[0] === word[0].toUpperCase() ? r.charAt(0).toUpperCase() + r.slice(1) : r;
        return { text: replacedWord + punc, changed: true, old: word };
      }
      return { text: word, changed: false };
    });
    
    setOutputTokens(tokens);
  };

  const handleCopy = () => { 
    const plainText = outputTokens.map(t => t.text).join('');
    navigator.clipboard.writeText(plainText); 
    setCopied(true); 
    setTimeout(() => setCopied(false), 2000); 
  };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Parafrase Teks Online Gratis - Susun Ulang Kalimat</h1>
      <p className="text-gray-500 mb-6">Alat parafrase teks otomatis untuk menyusun ulang kalimat agar terhindar dari plagiarisme. Gratis, cepat, dan mudah digunakan tanpa batasan untuk skripsi atau artikel. Kata yang berubah akan <span className="bg-amber-200 text-amber-800 px-1 rounded">ditandai</span>.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2">Teks Asli</label>
          <textarea 
            className="flex-1 min-h-[250px] p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none resize-none shadow-sm text-sm" 
            placeholder="Ketik atau tempel teks di sini..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
          />
        </div>
        
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-700">Hasil Parafrase</label>
            {outputTokens.length > 0 && (
              <button onClick={handleCopy} className="text-xs font-semibold px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center gap-1.5 transition-colors">
                {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                {copied ? 'Tersalin!' : 'Salin Teks'}
              </button>
            )}
          </div>
          
          <div className="flex-1 min-h-[250px] p-4 border border-gray-200 rounded-2xl bg-gray-50 shadow-sm text-sm overflow-y-auto whitespace-pre-wrap">
            {outputTokens.length === 0 ? (
              <span className="text-gray-400">Hasil parafrase akan muncul di sini...</span>
            ) : (
              outputTokens.map((token, i) => (
                <span 
                  key={i} 
                  title={token.changed ? `Asli: ${token.old}` : ''}
                  className={token.changed ? "bg-amber-200 text-amber-900 font-medium px-0.5 rounded cursor-help" : ""}
                >
                  {token.text}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
      
      <button 
        onClick={paraphrase} 
        disabled={!input.trim()} 
        className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <RefreshCw size={20} /> Parafrase Sekarang
      </button>
    </div>
  );
}
