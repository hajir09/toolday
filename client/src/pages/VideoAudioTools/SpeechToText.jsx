import { useState, useEffect } from 'react';
import { Mic, Square, Copy, Check, Download, FileText, Printer } from 'lucide-react';

export default function SpeechToText() {
  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'id-ID';
      
      rec.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + ' ';
          }
        }
        if (finalTranscript) {
          setText(prev => prev + finalTranscript);
        }
      };
      
      rec.onerror = () => setListening(false);
      rec.onend = () => {
        if (listening) rec.start(); // auto-restart if still listening mode
      };
      
      setRecognition(rec);
    }
  }, [listening]);

  const toggleListen = () => {
    if (!recognition) {
      alert("Browser Anda tidak mendukung Speech Recognition API. Coba gunakan Google Chrome.");
      return;
    }
    
    if (listening) {
      recognition.stop();
      setListening(false);
    } else {
      recognition.start();
      setListening(true);
    }
  };

  const handleCopy = () => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const downloadTxt = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Speech-To-Text-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadWord = () => {
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Export HTML to Word</title></head><body>";
    const footer = "</body></html>";
    const html = header + text.replace(/\n/g, '<br>') + footer;
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Speech-To-Text-${Date.now()}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const printPdf = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Cetak PDF - Toolday</title>');
    printWindow.document.write('<style>body { font-family: sans-serif; padding: 20px; line-height: 1.6; white-space: pre-wrap; }</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(text);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Speech to Text (Suara ke Teks) Akurat Online</h1>
      <p className="text-gray-500 mb-6">Ubah ucapan atau suara dari mikrofon Anda menjadi teks tertulis otomatis. Voice typing akurat untuk mencatat ide atau mendikte laporan tulisan dengan instan dan gratis.</p>
      
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex flex-wrap gap-2 mb-4 justify-between items-center">
          <div className="flex gap-2">
            <button 
              onClick={toggleListen} 
              className={`px-6 py-2.5 text-white rounded-lg flex items-center gap-2 font-semibold transition-colors ${listening ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
            >
              {listening ? <><Square size={18} /> Berhenti Mendengar</> : <><Mic size={18} /> Mulai Dikte</>}
            </button>
            <button onClick={() => setText('')} disabled={!text} className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 text-gray-700 rounded-lg text-sm font-semibold">Bersihkan</button>
          </div>
          
          <div className="flex gap-2">
            <button onClick={downloadTxt} disabled={!text} className="px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-semibold flex items-center gap-1.5 disabled:opacity-50" title="Download sebagai Notepad .txt">
              <FileText size={16} /> TXT
            </button>
            <button onClick={downloadWord} disabled={!text} className="px-3 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg text-sm font-semibold flex items-center gap-1.5 disabled:opacity-50" title="Download sebagai Microsoft Word .doc">
              <Download size={16} /> Word
            </button>
            <button onClick={printPdf} disabled={!text} className="px-3 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg text-sm font-semibold flex items-center gap-1.5 disabled:opacity-50" title="Simpan sebagai PDF (Print)">
              <Printer size={16} /> PDF
            </button>
          </div>
        </div>
        
        <div className="relative">
          <textarea 
            value={text} 
            onChange={e => setText(e.target.value)}
            className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 text-lg leading-relaxed bg-gray-50"
            placeholder={listening ? "Silakan bicara, saya sedang mendengarkan..." : "Klik Mulai Dikte lalu bicaralah..."}
          />
          <button onClick={handleCopy} disabled={!text} className="absolute top-4 right-4 px-3 py-1.5 bg-white rounded-lg shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center gap-1.5 text-sm font-semibold disabled:opacity-50">
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />} {copied ? 'Tersalin' : 'Salin Semua'}
          </button>
        </div>
      </div>
    </div>
  );
}
