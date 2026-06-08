import { useState, useEffect } from 'react';
import { Users, Shuffle, Plus, Trash2, Wand2, Settings2, Keyboard, Loader2 } from 'lucide-react';

// Fisher-Yates Shuffle
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function splitIntoTeams(members, teamCount) {
  const shuffled = shuffle(members);
  const teams = Array.from({ length: teamCount }, () => []);
  shuffled.forEach((m, i) => {
    teams[i % teamCount].push(m);
  });
  return teams;
}

const COLORS = [
  'bg-blue-50 border-blue-200 text-blue-900', 'bg-green-50 border-green-200 text-green-900', 
  'bg-purple-50 border-purple-200 text-purple-900', 'bg-orange-50 border-orange-200 text-orange-900', 
  'bg-pink-50 border-pink-200 text-pink-900', 'bg-teal-50 border-teal-200 text-teal-900', 
  'bg-red-50 border-red-200 text-red-900', 'bg-indigo-50 border-indigo-200 text-indigo-900'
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

// Dramatic heartbeat/tick
const playSuspense = () => {
  try {
    const ctx = initAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'square';
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {}
};

const playTada = () => {
  try {
    const ctx = initAudio();
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C Major
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const startTime = ctx.currentTime + (i === 3 ? 0.3 : i * 0.1);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.4, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 2);
      osc.start(startTime);
      osc.stop(startTime + 2);
    });
  } catch (e) {}
};

export default function TeamMaker() {
  const [mode, setMode] = useState('auto'); // 'manual' | 'auto'
  
  // Manual State
  const [names, setNames] = useState(['', '', '', '']);
  
  // Auto State
  const [autoCount, setAutoCount] = useState(10);
  const [autoPrefix, setAutoPrefix] = useState('Pemain');
  const [autoFormat, setAutoFormat] = useState('number'); // 'number' | 'letter'
  
  // Shared
  const [teamCount, setTeamCount] = useState(2);
  const [teams, setTeams] = useState([]);
  const [isShuffling, setIsShuffling] = useState(false);

  // Manual Actions
  const addName = () => setNames([...names, '']);
  const removeName = (i) => setNames(names.filter((_, idx) => idx !== i));
  const updateName = (i, val) => { const n = [...names]; n[i] = val; setNames(n); };

  const generateLetters = (index) => {
    let letter = '';
    let temp = index;
    while (temp >= 0) {
      letter = String.fromCharCode(65 + (temp % 26)) + letter;
      temp = Math.floor(temp / 26) - 1;
    }
    return letter;
  };

  const makeTeams = () => {
    let validNames = [];
    
    if (mode === 'manual') {
      validNames = names.filter(n => n.trim());
      if (validNames.length < teamCount) {
        alert('Jumlah anggota yang diisi harus lebih banyak dari jumlah tim!');
        return;
      }
    } else {
      if (autoCount < teamCount) {
        alert('Total anggota harus lebih banyak dari jumlah tim!');
        return;
      }
      for (let i = 0; i < autoCount; i++) {
        const suffix = autoFormat === 'number' ? (i + 1) : generateLetters(i);
        validNames.push(`${autoPrefix.trim()} ${suffix}`.trim());
      }
    }
    
    // Mulai proses dramatis!
    initAudio();
    setIsShuffling(true);
    setTeams([]);
    
    let ticks = 0;
    const maxTicks = 18; // Sekitar 3 detik deg-degan (18 * 150ms)
    
    const interval = setInterval(() => {
      playSuspense();
      ticks++;
      if (ticks >= maxTicks) {
        clearInterval(interval);
        setTimeout(() => {
          playTada();
          setTeams(splitIntoTeams(validNames, teamCount));
          setIsShuffling(false);
        }, 600); // Pause sunyi sebentar sebelum "Boom!"
      }
    }, 150);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Pembuat Tim Acak (Random Team Generator)</h1>
      <p className="text-gray-500 mb-6">Bagi daftar nama ke dalam beberapa kelompok atau tim secara acak, adil, dan dramatis. Cocok untuk kelas dan game.</p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Kolom Kiri: Pengaturan */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-200 flex flex-col max-h-[800px]">
          
          <div className="mb-6">
            <label className="text-sm font-bold text-gray-700 mb-3 block">Mau buat berapa tim?</label>
            <div className="flex items-center gap-3">
              <input 
                type="number" min="2" max="50" 
                value={teamCount} 
                disabled={isShuffling}
                onChange={(e) => setTeamCount(Math.max(2, Number(e.target.value)))} 
                className="w-24 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xl font-bold text-center disabled:opacity-50" 
              />
              <span className="text-gray-500 font-medium">Tim / Kelompok</span>
            </div>
          </div>

          <div className="w-full h-px bg-gray-100 my-6"></div>

          <label className="text-sm font-bold text-gray-700 mb-3 block">Pilih Mode Input Anggota:</label>
          <div className="flex p-1 bg-gray-100 rounded-xl mb-6">
            <button 
              onClick={() => !isShuffling && setMode('auto')} 
              disabled={isShuffling}
              className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${mode === 'auto' ? 'bg-white shadow text-blue-700' : 'text-gray-500 hover:bg-gray-200'} disabled:opacity-50`}
            >
              <Wand2 size={16} /> Otomatis
            </button>
            <button 
              onClick={() => !isShuffling && setMode('manual')} 
              disabled={isShuffling}
              className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${mode === 'manual' ? 'bg-white shadow text-blue-700' : 'text-gray-500 hover:bg-gray-200'} disabled:opacity-50`}
            >
              <Keyboard size={16} /> Ketik Manual
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {mode === 'auto' ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-xs text-blue-700 mb-4 font-medium"><Settings2 size={14} className="inline mr-1" /> Mode ini akan otomatis membuatkan daftar nama (misal: "Si A", "Pemain 1") tanpa perlu repot mengetik satu-satu.</p>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-blue-900 block mb-1">Total Orang/Anggota Keseluruhan</label>
                      <input type="number" min="2" max="500" disabled={isShuffling} value={autoCount} onChange={(e) => setAutoCount(Number(e.target.value))} className="w-full p-2.5 border border-blue-200 rounded-lg outline-none focus:border-blue-500 disabled:opacity-50" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-blue-900 block mb-1">Kata Awalan (Prefix)</label>
                      <input type="text" value={autoPrefix} disabled={isShuffling} onChange={(e) => setAutoPrefix(e.target.value)} placeholder="Contoh: Pemain, Si, Kelompok" className="w-full p-2.5 border border-blue-200 rounded-lg outline-none focus:border-blue-500 disabled:opacity-50" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-blue-900 block mb-1">Akhiran (Suffix)</label>
                      <select value={autoFormat} disabled={isShuffling} onChange={(e) => setAutoFormat(e.target.value)} className="w-full p-2.5 border border-blue-200 rounded-lg outline-none focus:border-blue-500 bg-white disabled:opacity-50">
                        <option value="number">Angka (1, 2, 3...)</option>
                        <option value="letter">Abjad Huruf (A, B, C...)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                <div className="space-y-2 pb-4">
                  {names.map((name, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 shrink-0">{i+1}</div>
                      <input type="text" disabled={isShuffling} value={name} onChange={(e) => updateName(i, e.target.value)} placeholder={`Ketik nama...`} className="flex-1 p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm disabled:opacity-50" />
                      {names.length > 2 && <button onClick={() => !isShuffling && removeName(i)} disabled={isShuffling} className="p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors disabled:opacity-30"><Trash2 size={16} /></button>}
                    </div>
                  ))}
                  <button onClick={addName} disabled={isShuffling} className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm font-bold text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-4">
                    <Plus size={16} /> Tambah Baris Nama
                  </button>
                </div>
              </div>
            )}
          </div>

          <button onClick={makeTeams} disabled={isShuffling} className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.02] active:scale-95">
            {isShuffling ? <Loader2 size={20} className="animate-spin" /> : <Shuffle size={20} />}
            {isShuffling ? 'MENGACAK TIM...' : 'Mulai Acak Kelompok!'}
          </button>
        </div>

        {/* Kolom Kanan: Hasil */}
        <div className="lg:col-span-8 bg-gray-50 rounded-3xl p-6 border border-gray-200 overflow-hidden relative min-h-[500px] flex flex-col">
          {isShuffling ? (
            <div className="absolute inset-0 z-10 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in">
              <div className="relative flex items-center justify-center">
                <div className="w-32 h-32 border-8 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-4xl">🎲</div>
              </div>
              <h2 className="mt-8 text-2xl font-black text-blue-900 tracking-widest animate-pulse">SISTEM MENGACAK...</h2>
              <p className="text-gray-500 mt-2 font-bold text-lg">Siapakah yang akan satu tim?</p>
            </div>
          ) : !teams.length ? (
            <div className="flex-1 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-center p-12 bg-white">
              <div className="w-24 h-24 bg-blue-50 text-blue-400 rounded-full flex items-center justify-center mb-6">
                <Users size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">Area Hasil Acak</h3>
              <p className="text-gray-500 max-w-md">Isi anggota dan jumlah tim di sebelah kiri, lalu klik tombol biru untuk mulai mengundi tim secara acak!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 content-start">
              {teams.map((team, i) => (
                <div key={i} className={`p-5 rounded-2xl border-2 ${COLORS[i % COLORS.length]} shadow-sm animate-in zoom-in slide-in-from-bottom-4`} style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}>
                  <h3 className="font-extrabold text-xl flex items-center justify-between mb-4 border-b border-current/20 pb-3">
                    <span className="flex items-center gap-2"><Users size={20} opacity={0.7} /> Kelompok {i + 1}</span>
                    <span className="text-xs font-bold px-2 py-1 bg-current/10 rounded-lg">{team.length} Orang</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {team.map((member, j) => (
                      <li key={j} className="text-sm font-bold bg-white/70 px-3 py-2.5 rounded-xl flex items-center gap-3 shadow-sm border border-current/10">
                        <span className="w-6 h-6 rounded-full bg-current/15 flex items-center justify-center text-[10px] shrink-0 border border-current/20">{j+1}</span>
                        {member}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
