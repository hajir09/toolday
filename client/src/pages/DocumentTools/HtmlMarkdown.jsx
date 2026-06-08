import { useState } from 'react';
import { Copy, Check, FileText } from 'lucide-react';

export default function HtmlMarkdown() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const convert = (html) => {
    let md = html
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n')
      .replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**')
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
      .replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
      .replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)')
      .replace(/<br\s*[\/]?>/gi, '\n');
    setOutput(md);
  };

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">HTML to Markdown Converter</h1>
      <p className="text-gray-500 mb-6">Ubah kode HTML menjadi format Markdown yang mudah dibaca. Alat instan tanpa instalasi.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => { setInput(e.target.value); convert(e.target.value); }} className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-mono text-sm" placeholder="<h1>Heading</h1>\n<b>Bold text</b>"></textarea>
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-64 p-4 border border-gray-200 rounded-xl bg-gray-50 font-mono text-sm" placeholder="# Heading\n**Bold text**"></textarea>
          <button onClick={handleCopy} className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 border border-gray-200 text-gray-600">
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
