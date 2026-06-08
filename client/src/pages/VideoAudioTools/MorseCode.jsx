import { useState, useRef } from 'react';
import { Radio, Play, Square } from 'lucide-react';

const MORSE_DICT = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--',
  '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
  '9': '----.', '0': '-----', ' ': '/'
};

export default function MorseCode() {
  const [text, setText] = useState('');
  const [morse, setMorse] = useState('');
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const timeoutRef = useRef(null);

  const convertToMorse = (str) => {
    const encoded = str.toUpperCase().split('').map(char => MORSE_DICT[char] || '').join(' ');
    setMorse(encoded);
  };

  const playMorse = async () => {
    if (!morse || playing) return;
    setPlaying(true);
    
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    
    const dotDuration = 100; // ms
    let time = ctx.currentTime;
    
    const playBeep = (duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 600;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      gain.gain.setValueAtTime(1, time);
      gain.gain.setValueAtTime(0, time + duration / 1000);
      osc.stop(time + duration / 1000);
      time += duration / 1000;
    };

    const addSilence = (duration) => {
      time += duration / 1000;
    };

    for (let char of morse) {
      if (char === '.') {
        playBeep(dotDuration);
        addSilence(dotDuration);
      } else if (char === '-') {
        playBeep(dotDuration * 3);
        addSilence(dotDuration);
      } else if (char === ' ') {
        addSilence(dotDuration * 3);
      } else if (char === '/') {
        addSilence(dotDuration * 7);
      }
    }
    
    const totalTime = (time - ctx.currentTime) * 1000;
    timeoutRef.current = setTimeout(() => {
      setPlaying(false);
    }, totalTime);
  };

  const stopMorse = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setPlaying(false);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Penerjemah Sandi Morse dengan Audio</h1>
      <p className="text-gray-500 mb-6">Terjemahkan teks ke Sandi Morse (titik & garis) lengkap dengan output suara beep audio yang bisa diunduh.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <textarea 
            value={text} 
            onChange={e => { setText(e.target.value); convertToMorse(e.target.value); }} 
            className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 font-medium" 
            placeholder="Ketik teks di sini..." 
          />
          <div className="flex gap-2">
            {!playing ? (
              <button onClick={playMorse} disabled={!morse} className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl flex items-center justify-center gap-2 font-bold disabled:opacity-50 transition-colors shadow-sm shadow-rose-200">
                <Play size={20} /> Putar Audio Morse
              </button>
            ) : (
              <button onClick={stopMorse} className="w-full py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-xl flex items-center justify-center gap-2 font-bold shadow-sm">
                <Square size={20} /> Hentikan Audio
              </button>
            )}
          </div>
        </div>
        <textarea 
          value={morse} 
          readOnly 
          className="w-full h-48 p-4 border border-gray-200 rounded-xl bg-gray-50 font-mono text-xl tracking-[0.2em] text-rose-700 font-bold" 
          placeholder=".-.. .. --- / -- --- .-. ... ." 
        />
      </div>
    </div>
  );
}
