import { useState } from 'react';
import { Copy, Check, Type } from 'lucide-react';

const conversions = [
  { id: 'upper', label: 'UPPER CASE', fn: (t) => t.toUpperCase() },
  { id: 'lower', label: 'lower case', fn: (t) => t.toLowerCase() },
  { id: 'title', label: 'Title Case', fn: (t) => t.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.substr(1).toLowerCase()) },
  { id: 'sentence', label: 'Sentence case', fn: (t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() },
  { id: 'toggle', label: 'tOGGLE cASE', fn: (t) => t.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join('') },
  { id: 'capitalize', label: 'Capitalize Words', fn: (t) => t.replace(/\b\w/g, c => c.toUpperCase()) },
];

export default function CaseConvert() {
  const [text, setText] = useState('');
  const [converted, setConverted] = useState('');
  const [activeMode, setActiveMode] = useState('');
  const [copied, setCopied] = useState(false);

  const handleConvert = (conv) => { setActiveMode(conv.id); setConverted(conv.fn(text)); };
  const handleCopy = () => { navigator.clipboard.writeText(converted); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Pengubah Huruf Besar/Kecil (Case Converter)</h1>
      <p className="text-gray-500 mb-6">Ubah teks menjadi UPPERCASE, lowercase, Title Case, atau aLTeRnAtInG cAsE dengan sekali klik tanpa aplikasi tambahan.</p>
      <textarea className="w-full min-h-[180px] p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none resize-none mb-4" placeholder="Ketik atau tempel teks..." value={text} onChange={(e) => setText(e.target.value)} />
      <div className="flex flex-wrap gap-2 mb-4">
        {conversions.map(conv => (
          <button key={conv.id} onClick={() => handleConvert(conv)} disabled={!text.trim()} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-40 ${activeMode === conv.id ? 'bg-tech-blue text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{conv.label}</button>
        ))}
      </div>
      {converted && (
        <div className="bg-white p-4 rounded-xl shadow border">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-500 flex items-center gap-1"><Type size={14} /> Hasil</span>
            <button onClick={handleCopy} className="text-sm text-tech-blue flex items-center gap-1 hover:underline">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Tersalin!' : 'Salin'}</button>
          </div>
          <p className="text-gray-800 whitespace-pre-wrap">{converted}</p>
        </div>
      )}
    </div>
  );
}
