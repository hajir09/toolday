import { useState, useEffect } from 'react';
import { Volume2, Play, Square, Download, AlertCircle } from 'lucide-react';

export default function TextToSpeech() {
  const [text, setText] = useState('');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0) {
        // default to Indonesian if available
        const idVoice = availableVoices.find(v => v.lang.includes('id'));
        setSelectedVoice(idVoice ? idVoice.name : availableVoices[0].name);
      }
    };
    
    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const speak = () => {
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find(v => v.name === selectedVoice);
    if (voice) utterance.voice = voice;
    utterance.rate = rate;
    
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setPlaying(false);
  };

  const downloadAudio = () => {
    if (!text) return;
    // Dapatkan kode bahasa dari voice yang dipilih (misal: id-ID -> id)
    const voiceObj = voices.find(v => v.name === selectedVoice);
    const lang = voiceObj ? voiceObj.lang.split('-')[0] : 'id';
    
    // Potong teks maksimal 200 karakter karena batasan Google TTS
    const safeText = encodeURIComponent(text.slice(0, 200));
    
    // Gunakan Google Translate TTS tidak resmi untuk mendapatkan file MP3
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${safeText}`;
    
    // Buka di tab baru agar browser bisa mengunduh atau memutar native
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Text to Speech (Ubah Teks Jadi Suara Alami)</h1>
      <p className="text-gray-500 mb-6">Konversi tulisan teks menjadi ucapan (suara robotik atau manusia asli) dengan berbagai pilihan bahasa (Google Voices) secara gratis tanpa kuota layanan API.</p>
      
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <textarea 
            value={text} 
            onChange={e => setText(e.target.value)}
            className="w-full h-48 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 text-sm mb-4"
            placeholder="Ketik teks yang ingin diucapkan di sini..."
          />
          <div className="flex flex-wrap gap-2">
            {!playing ? (
              <button onClick={speak} disabled={!text} className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg flex items-center gap-2 font-semibold disabled:opacity-50 transition-all">
                <Play size={18} /> Bacakan Teks
              </button>
            ) : (
              <button onClick={stop} className="px-6 py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-lg flex items-center gap-2 font-semibold">
                <Square size={18} /> Hentikan Suara
              </button>
            )}
            
            <button onClick={downloadAudio} disabled={!text} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center gap-2 font-semibold disabled:opacity-50 transition-all ml-auto">
              <Download size={18} /> Download MP3
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-amber-50 text-amber-800 rounded-xl flex gap-2 items-start text-xs border border-amber-200">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <p>
              <strong>Catatan Download:</strong> Karena batasan keamanan Browser, fitur Download MP3 menggunakan server Google TTS dan dibatasi <strong>maksimal 200 karakter</strong> pertama. Klik kanan dan pilih "Save Audio As..." pada tab baru yang terbuka.
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Pilih Suara/Bahasa</label>
            <select 
              value={selectedVoice} 
              onChange={e => setSelectedVoice(e.target.value)}
              className="w-full p-2 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:ring-2 focus:ring-rose-500 outline-none"
            >
              {voices.map(v => (
                <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Kecepatan Bicara: {rate}x</label>
            <input 
              type="range" 
              min="0.5" max="2" step="0.1" 
              value={rate} 
              onChange={e => setRate(parseFloat(e.target.value))}
              className="w-full accent-rose-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
