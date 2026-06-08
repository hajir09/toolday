import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';

export default function TextToDoc() {
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('dokumen-toolday');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const downloadFile = (content, mimeType, extension) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName || 'dokumen'}.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownload = async (format) => {
    if (!text.trim()) return alert('Teks tidak boleh kosong!');

    switch (format) {
      case 'txt':
        downloadFile(text, 'text/plain', 'txt');
        break;
      case 'md':
        downloadFile(text, 'text/markdown', 'md');
        break;
      case 'csv':
        downloadFile(text, 'text/csv', 'csv');
        break;
      case 'pdf':
        await generateRealPDF();
        break;
      case 'word':
        const wordHtml = `
          <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
          <head><meta charset='utf-8'><title>${fileName}</title></head>
          <body>
            ${text.replace(/\n/g, '<br>')}
          </body>
          </html>
        `;
        downloadFile(wordHtml, 'application/msword', 'doc');
        break;
      case 'excel':
        const excelHtml = `
          <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
          <head><meta charset="utf-8"></head>
          <body>
            <table>
              ${text.split('\n').map(row => `<tr>${row.split(',').map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}
            </table>
          </body>
          </html>
        `;
        downloadFile(excelHtml, 'application/vnd.ms-excel', 'xls');
        break;
      default:
        break;
    }
  };

  const generateRealPDF = async () => {
    setIsGeneratingPdf(true);
    try {
      if (!window.html2pdf) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      const element = document.createElement('div');
      element.style.padding = '20px';
      element.style.fontSize = '14px';
      element.style.fontFamily = 'Arial, sans-serif';
      element.style.lineHeight = '1.6';
      element.innerHTML = text.replace(/\n/g, '<br>');
      
      const opt = {
        margin:       1,
        filename:     `${fileName || 'dokumen'}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
      };

      await window.html2pdf().set(opt).from(element).save();
    } catch (err) {
      alert("Gagal membuat PDF. Pastikan koneksi internet Anda aktif untuk memuat library PDF.");
      console.error(err);
    }
    setIsGeneratingPdf(false);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Teks ke Dokumen (TXT, PDF, Word, Excel) Online</h1>
      <p className="text-gray-500 mb-6">Konversi teks biasa (plain text) Anda menjadi berbagai format file dokumen siap unduh (TXT, Markdown, CSV, Excel, Word, PDF) secara instan tanpa perlu mendaftar.</p>
      
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Nama File (opsional, contoh: laporan-saya)" 
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-gray-50 focus:bg-white transition-colors"
        />
        <textarea 
          className="w-full h-[400px] p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-sm resize-none" 
          placeholder="Ketik atau tempel teks Anda di sini...&#10;&#10;Catatan untuk konversi Excel & CSV: Gunakan tanda koma (,) untuk memisahkan teks antar kolom, dan Enter untuk berpindah ke baris baru."
          value={text} 
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-2">
          <button onClick={() => handleDownload('txt')} className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all font-bold text-xs shadow-sm hover:shadow active:scale-95">
            <Download size={14} /> TXT
          </button>
          <button onClick={() => handleDownload('md')} className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all font-bold text-xs shadow-sm hover:shadow active:scale-95">
            <Download size={14} /> MD
          </button>
          <button onClick={() => handleDownload('csv')} className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl transition-all font-bold text-xs shadow-sm hover:shadow active:scale-95 border border-emerald-100">
            <Download size={14} /> CSV
          </button>
          <button onClick={() => handleDownload('excel')} className="flex items-center justify-center gap-2 px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-xl transition-all font-bold text-xs shadow-sm hover:shadow active:scale-95 border border-green-100">
            <Download size={14} /> EXCEL
          </button>
          <button onClick={() => handleDownload('word')} className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl transition-all font-bold text-xs shadow-sm hover:shadow active:scale-95 border border-blue-100">
            <Download size={14} /> WORD
          </button>
          <button onClick={() => handleDownload('pdf')} disabled={isGeneratingPdf} className="flex items-center justify-center gap-2 px-4 py-3 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl transition-all font-bold text-xs shadow-sm hover:shadow active:scale-95 disabled:opacity-50 border border-rose-100">
            {isGeneratingPdf ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />} PDF
          </button>
        </div>
      </div>
    </div>
  );
}
