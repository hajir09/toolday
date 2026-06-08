import { useState } from 'react';
import { Copy, Check, ArrowRightLeft } from 'lucide-react';

export default function Base64Encode() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState('encode');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = () => {
    setError('');
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch {
      setError('Input tidak valid untuk operasi ini.');
      setOutput('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Base64 Encoder & Decoder</h1>
      <p className="text-gray-500 mb-6">Konversi teks string atau data ke format Base64 dan sebaliknya secara aman di browser klien.</p>

      <div className="flex gap-3 mb-4">
        <button onClick={() => setMode('encode')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${mode === 'encode' ? 'bg-tech-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Encode</button>
        <button onClick={() => setMode('decode')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${mode === 'decode' ? 'bg-tech-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Decode</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-600 mb-2">Input</label>
          <textarea className="flex-1 min-h-[200px] p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none resize-none font-mono text-sm" placeholder={mode === 'encode' ? 'Teks biasa...' : 'String Base64...'} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-600">Output</label>
            {output && <button onClick={handleCopy} className="text-sm text-tech-blue flex items-center gap-1 hover:underline">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Tersalin!' : 'Salin'}</button>}
          </div>
          <textarea readOnly className={`flex-1 min-h-[200px] p-4 border rounded-xl bg-gray-50 resize-none font-mono text-sm ${error ? 'border-red-400' : 'border-gray-300'}`} value={error || output} placeholder="Hasil akan muncul di sini..." />
        </div>
      </div>

      <button onClick={handleConvert} disabled={!input.trim()} className="mt-4 w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
        <ArrowRightLeft size={20} /> {mode === 'encode' ? 'Encode ke Base64' : 'Decode dari Base64'}
      </button>
    </div>
  );
}
