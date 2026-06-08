import { useState } from 'react';
import { Copy, Check, FileCode } from 'lucide-react';

export default function MarkdownHtml() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const convert = (text) => {
    let html = text
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/\*\*(.*)\*\*/gim, '<b>$1</b>')
      .replace(/\*(.*)\*/gim, '<i>$1</i>')
      .replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2'>$1</a>")
      .replace(/\n$/gim, '<br />');
    setOutput(html);
  };

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Markdown to HTML Converter Online</h1>
      <p className="text-gray-500 mb-6">Konversi kode Markdown menjadi tag HTML bersih secara instan. Cocok untuk blogger dan developer web.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => { setInput(e.target.value); convert(e.target.value); }} className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-mono text-sm" placeholder="# Heading\n**Bold text**\n[Link](http://example.com)"></textarea>
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-64 p-4 border border-gray-200 rounded-xl bg-gray-50 font-mono text-sm" placeholder="<h1>Heading</h1>\n<b>Bold text</b>\n<a href='http://example.com'>Link</a>"></textarea>
          <button onClick={handleCopy} className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 border border-gray-200 text-gray-600">
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
