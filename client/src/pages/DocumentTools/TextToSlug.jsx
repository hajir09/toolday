import { useState } from 'react';
import { Copy, Check, Link } from 'lucide-react';

export default function TextToSlug() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const convert = (text) => {
    let slug = text.toLowerCase().trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setOutput(slug);
  };

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">URL Slug Generator (Text to Slug)</h1>
      <p className="text-gray-500 mb-6">Ubah judul artikel atau teks menjadi URL Slug yang ramah SEO dan valid dengan cepat.</p>
      
      <div className="space-y-4">
        <textarea value={input} onChange={(e) => { setInput(e.target.value); convert(e.target.value); }} className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Ketik Judul Artikel Anda Di Sini..."></textarea>
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-32 p-4 border border-gray-200 rounded-xl bg-gray-50 text-sm font-mono" placeholder="ketik-judul-artikel-anda-di-sini"></textarea>
          <button onClick={handleCopy} className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 border border-gray-200 text-gray-600">
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
