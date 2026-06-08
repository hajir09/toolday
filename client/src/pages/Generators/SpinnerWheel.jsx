import { useState, useRef, useEffect } from 'react';
import { Plus, Trash2, RotateCw, Settings2, Trophy, Volume2 } from 'lucide-react';

const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e', 
  '#06b6d4', '#3b82f6', '#6366f1', '#a855f7', '#ec4899',
  '#eab308', '#14b8a6', '#8b5cf6', '#f43f5e', '#0ea5e9'
];

// --- SOUND EFFECTS VIA WEB AUDIO API ---
let globalAudioCtx = null;
const initAudio = () => {
  if (!globalAudioCtx) {
    globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (globalAudioCtx.state === 'suspended') {
    globalAudioCtx.resume();
  }
  return globalAudioCtx;
};

const playTick = () => {
  try {
    const audioCtx = initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch (e) {}
};

const playWin = () => {
  try {
    const audioCtx = initAudio();
    // Tada! chord
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C Major
    freqs.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      const startTime = audioCtx.currentTime + (i === 3 ? 0.3 : i * 0.1);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.3, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 1.5);
      osc.start(startTime);
      osc.stop(startTime + 1.5);
    });
  } catch (e) {}
};

export default function SpinnerWheel() {
  const [mode, setMode] = useState('custom'); // custom, number, letter
  const [items, setItems] = useState(['Hadiah Utama', 'Zonk', 'Uang Tunai', 'Coba Lagi', 'Mobil', 'Sepeda']);
  
  // Auto mode states
  const [rangeStart, setRangeStart] = useState(1);
  const [rangeEnd, setRangeEnd] = useState(10);
  
  const [letterStart, setLetterStart] = useState('A');
  const [letterEnd, setLetterEnd] = useState('Z');
  
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const tickIntervalRef = useRef(null);

  // Auto Generate Items
  useEffect(() => {
    if (mode === 'number') {
      const arr = [];
      const start = Math.max(0, parseInt(rangeStart) || 1);
      const end = Math.max(start + 1, parseInt(rangeEnd) || 10);
      const limit = Math.min(end, start + 100); // Limit max 100 items for performance
      for (let i = start; i <= limit; i++) arr.push(i.toString());
      setItems(arr);
    } else if (mode === 'letter') {
      const arr = [];
      const s = (letterStart || 'A').toUpperCase().charCodeAt(0);
      const e = (letterEnd || 'Z').toUpperCase().charCodeAt(0);
      // Validasi agar hanya huruf A-Z
      const startValid = Math.max(65, Math.min(90, s));
      const endValid = Math.max(65, Math.min(90, e));
      
      const min = Math.min(startValid, endValid);
      const max = Math.max(startValid, endValid);
      
      for (let i = min; i <= max; i++) arr.push(String.fromCharCode(i));
      setItems(arr);
    }
  }, [mode, rangeStart, rangeEnd, letterStart, letterEnd]);

  const addItem = () => setItems([...items, `Pilihan ${items.length + 1}`]);
  const removeItem = (i) => items.length > 2 && setItems(items.filter((_, idx) => idx !== i));
  const updateItem = (i, val) => { const n = [...items]; n[i] = val; setItems(n); };

  const spin = () => {
    if (spinning || items.length < 2) return;
    setSpinning(true);
    setWinner('');
    
    // Resume audio context directly on user interaction to prevent browser blocking
    if (soundEnabled) {
      initAudio();
    }
    
    // Spin logic
    const durationMs = 5000;
    const extraSpins = 8 * 360;
    const randomAngle = Math.floor(Math.random() * 360);
    const totalRotation = rotation + extraSpins + randomAngle;
    setRotation(totalRotation);

    // Simulated tick sounds
    if (soundEnabled) {
      let ticks = 0;
      const totalTicks = 30; // Approx how many ticks
      
      const playTickSound = () => {
        if (ticks >= totalTicks) return;
        playTick();
        ticks++;
        // Ease-out timeout calculation (gets slower)
        const progress = ticks / totalTicks;
        const delay = 20 + Math.pow(progress, 3) * 400; 
        tickIntervalRef.current = setTimeout(playTickSound, delay);
      };
      
      playTickSound();
    }

    setTimeout(() => {
      if (tickIntervalRef.current) clearTimeout(tickIntervalRef.current);
      
      const normalizedAngle = (360 - (totalRotation % 360)) % 360;
      const sliceAngle = 360 / items.length;
      
      const winnerIndex = Math.floor(normalizedAngle / sliceAngle);
      setWinner(items[winnerIndex] || items[0]);
      
      if (soundEnabled) playWin();
      setSpinning(false);
    }, durationMs);
  };

  const sliceAngle = 360 / items.length;

  return (
    <div className="max-w-5xl mx-auto animate-in">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-2 text-gray-800">Roda Putar Undian (Wheel Spinner) Online</h1>
          <p className="text-gray-500 mb-6">Roda rolet acak interaktif untuk memilih nama, pemenang undian, atau keputusan secara seru. Dilengkapi dengan efek suara drumroll dan terompet pemenang yang dramatis.</p>
        </div>
        <button 
          onClick={() => setSoundEnabled(!soundEnabled)} 
          className={`p-2.5 rounded-xl border flex items-center gap-2 text-sm font-bold transition-colors ${soundEnabled ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-gray-100 text-gray-400 border-gray-200'}`}
        >
          <Volume2 size={18} /> {soundEnabled ? 'Suara Nyala' : 'Bisu'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Kolom Kiri: Wheel Area */}
        <div className="lg:col-span-7 flex flex-col items-center bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
          
          {/* Confetti / winner bg effect */}
          {winner && <div className="absolute inset-0 bg-yellow-400/10 animate-pulse pointer-events-none" />}

          {/* Pointer Arrow */}
          <div className="relative mb-2 z-10">
            <div className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-rose-600 drop-shadow-md" />
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-rose-800/20 rounded-full blur-sm" />
          </div>

          {/* Roda Putar */}
          <div className="relative shadow-2xl rounded-full border-[8px] border-gray-900 bg-gray-900 overflow-hidden">
            <svg
              width="360"
              height="360"
              viewBox="0 0 360 360"
              className="transition-transform ease-[cubic-bezier(0.1,0.9,0.2,1)]"
              style={{ 
                transform: `rotate(${rotation}deg)`,
                transitionDuration: spinning ? '5000ms' : '0ms'
              }}
            >
              {items.map((item, i) => {
                const startAngle = i * sliceAngle;
                const endAngle = (i + 1) * sliceAngle;
                const startRad = (startAngle - 90) * Math.PI / 180;
                const endRad = (endAngle - 90) * Math.PI / 180;
                const x1 = 180 + 180 * Math.cos(startRad);
                const y1 = 180 + 180 * Math.sin(startRad);
                const x2 = 180 + 180 * Math.cos(endRad);
                const y2 = 180 + 180 * Math.sin(endRad);
                const largeArc = sliceAngle > 180 ? 1 : 0;
                
                // Text positioning
                const midRad = ((startAngle + endAngle) / 2 - 90) * Math.PI / 180;
                const textX = 180 + 100 * Math.cos(midRad);
                const textY = 180 + 100 * Math.sin(midRad);
                const textRotation = (startAngle + endAngle) / 2;

                // Smart Font Sizing
                let fSize = "14";
                if (items.length > 20) fSize = "8";
                else if (items.length > 10) fSize = "12";
                
                // If it's a very short string (like numbers or single letters), make it huge
                if (item.length <= 3) {
                  if (items.length <= 10) fSize = "32";
                  else if (items.length <= 20) fSize = "24";
                  else fSize = "16";
                }

                return (
                  <g key={i}>
                    <path
                      d={`M 180 180 L ${x1} ${y1} A 180 180 0 ${largeArc} 1 ${x2} ${y2} Z`}
                      fill={COLORS[i % COLORS.length]}
                      stroke="rgba(0,0,0,0.1)"
                      strokeWidth="1"
                    />
                    <text
                      x={textX}
                      y={textY}
                      fill="white"
                      fontSize={fSize}
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                      className="drop-shadow-md"
                    >
                      {item.length > 15 ? item.slice(0, 15) + '...' : item}
                    </text>
                  </g>
                );
              })}
              
              {/* Center Dot / Hub */}
              <circle cx="180" cy="180" r="25" fill="#1f2937" stroke="#374151" strokeWidth="4" />
              <circle cx="180" cy="180" r="10" fill="#f43f5e" />
            </svg>
          </div>

          <button 
            onClick={spin} 
            disabled={spinning || items.length < 2} 
            className="mt-8 bg-gradient-to-r from-rose-600 to-pink-600 text-white text-xl px-12 py-4 rounded-full font-black hover:from-rose-700 hover:to-pink-700 transition-all shadow-lg shadow-rose-300 disabled:opacity-50 disabled:scale-100 hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            {spinning ? <LoaderSpin /> : 'PUTAR RODA!'}
          </button>

          {/* Winner Announcement */}
          <div className={`mt-6 w-full text-center transition-all duration-500 transform ${winner ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-4'}`}>
            <div className="bg-yellow-50 border-2 border-yellow-400 p-6 rounded-2xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20"><Trophy size={64} className="text-yellow-500" /></div>
              <p className="text-sm text-yellow-600 font-bold uppercase tracking-widest mb-1">🎉 SELAMAT! HASILNYA ADALAH:</p>
              <p className="text-3xl font-black text-yellow-800 break-words relative z-10">{winner}</p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Pengaturan */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full max-h-[800px]">
          
          <label className="text-sm font-bold text-gray-700 mb-3 block"><Settings2 size={16} className="inline mr-1" /> Model Isian Roda</label>
          <div className="flex p-1 bg-gray-100 rounded-xl mb-6 shrink-0">
            {['custom', 'number', 'letter'].map(m => (
              <button 
                key={m}
                onClick={() => !spinning && setMode(m)} 
                disabled={spinning}
                className={`flex-1 py-2 rounded-lg text-sm font-bold capitalize transition-all ${mode === m ? 'bg-white shadow text-rose-600' : 'text-gray-500 hover:bg-gray-200'}`}
              >
                {m === 'custom' ? 'Manual' : m === 'number' ? 'Angka' : 'Abjad (A-Z)'}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {mode === 'number' ? (
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100 space-y-4">
                <p className="text-sm text-rose-800 font-medium">Buat roda yang berisi angka berurutan secara otomatis.</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-rose-900 block mb-1">Dari Angka</label>
                    <input type="number" value={rangeStart} onChange={e => setRangeStart(e.target.value)} disabled={spinning} className="w-full p-3 border border-rose-200 rounded-xl outline-none focus:border-rose-500 text-lg font-bold" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-rose-900 block mb-1">Sampai Angka</label>
                    <input type="number" value={rangeEnd} onChange={e => setRangeEnd(e.target.value)} disabled={spinning} className="w-full p-3 border border-rose-200 rounded-xl outline-none focus:border-rose-500 text-lg font-bold" />
                  </div>
                </div>
                <p className="text-[10px] text-rose-500">*Maksimal 100 pilihan angka untuk menjaga performa HP/Browser.</p>
              </div>
            ) : mode === 'letter' ? (
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100 space-y-4">
                <p className="text-sm text-rose-800 font-medium">Buat roda yang berisi urutan huruf abjad secara otomatis.</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-rose-900 block mb-1">Dari Huruf</label>
                    <input type="text" maxLength="1" value={letterStart} onChange={e => setLetterStart(e.target.value)} disabled={spinning} className="w-full p-3 border border-rose-200 rounded-xl outline-none focus:border-rose-500 text-lg font-bold uppercase text-center" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-rose-900 block mb-1">Sampai Huruf</label>
                    <input type="text" maxLength="1" value={letterEnd} onChange={e => setLetterEnd(e.target.value)} disabled={spinning} className="w-full p-3 border border-rose-200 rounded-xl outline-none focus:border-rose-500 text-lg font-bold uppercase text-center" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2 pb-4">
                <div className="flex justify-between items-center mb-2 sticky top-0 bg-white z-10 py-2">
                  <span className="text-xs font-bold text-gray-500 uppercase">Daftar Pilihan ({items.length})</span>
                  <button onClick={() => setItems([])} disabled={spinning} className="text-xs text-red-500 hover:underline">Hapus Semua</button>
                </div>
                {items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 group">
                    <div className="w-6 h-6 rounded-full shrink-0 shadow-inner border border-black/10" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <input 
                      type="text" 
                      value={item} 
                      disabled={spinning}
                      onChange={(e) => updateItem(i, e.target.value)} 
                      placeholder={`Pilihan ${i+1}`} 
                      className="flex-1 p-2.5 border border-gray-200 bg-gray-50 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-rose-500 focus:bg-white outline-none transition-colors" 
                    />
                    <button onClick={() => !spinning && removeItem(i)} disabled={spinning} className="p-2.5 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors disabled:opacity-30"><Trash2 size={18} /></button>
                  </div>
                ))}
                
                <button 
                  onClick={addItem} 
                  disabled={spinning}
                  className="w-full mt-4 py-3 border-2 border-dashed border-rose-200 rounded-xl text-sm font-bold text-rose-500 hover:border-rose-400 hover:bg-rose-50 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  <Plus size={18} /> Tambah Kolom Isian Baru
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

function LoaderSpin() {
  return <RotateCw size={24} className="animate-spin" />;
}
