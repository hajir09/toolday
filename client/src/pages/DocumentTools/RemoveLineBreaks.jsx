import { useState } from 'react';
import { Copy, Check, AlignJustify } from 'lucide-react';

export default function RemoveLineBreaks() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [withSpace, setWithSpace] = useState(true);

  const convert = (text, space) => {
    setOutput(text.replace(/(\r\n|\n|\r)/gm, space ? ' ' : ''));
  };

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Penghapus Spasi & Baris Kosong (Remove Line Breaks)</h1>
      <p className="text-gray-500 mb-6">Bersihkan teks berantakan dengan menghapus spasi ganda, enter, dan baris kosong dengan sekali klik.</p>
      
      <div className="mb-4 flex items-center gap-2">
        <input type="checkbox" id="space" checked={withSpace} onChange={(e) => { setWithSpace(e.target.checked); convert(input, e.target.checked); }} className="rounded text-blue-600" />
        <label htmlFor="space" className="text-sm text-gray-700">Ganti Enter dengan Spasi</label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => { setInput(e.target.value); convert(e.target.value, withSpace); }} className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Baris pertama\nBaris kedua"></textarea>
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-64 p-4 border border-gray-200 rounded-xl bg-gray-50 text-sm" placeholder="Baris pertama Baris kedua"></textarea>
          <button onClick={handleCopy} className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 border border-gray-200 text-gray-600">
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
