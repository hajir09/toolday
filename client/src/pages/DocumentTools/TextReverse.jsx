import { useState } from 'react';
import { Copy, Check, RefreshCw } from 'lucide-react';

export default function TextReverse() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const convert = (text) => {
    setOutput(text.split('').reverse().join(''));
  };

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Pembalik Teks (Text Reverser) & Kata</h1>
      <p className="text-gray-500 mb-6">Balikkan susunan huruf atau kata dalam teks Anda dari belakang ke depan secara otomatis.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => { setInput(e.target.value); convert(e.target.value); }} className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Ketik teks di sini..."></textarea>
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-64 p-4 border border-gray-200 rounded-xl bg-gray-50 text-sm" placeholder="...inis id sket kiteK"></textarea>
          <button onClick={handleCopy} className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 border border-gray-200 text-gray-600">
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
