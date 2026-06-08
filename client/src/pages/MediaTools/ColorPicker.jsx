import { useState, useEffect } from 'react';
import { Palette, Copy, Check } from 'lucide-react';

export default function ColorPicker() {
  const [hex, setHex] = useState('#0F52BA');
  const [rgb, setRgb] = useState('15, 82, 186');
  const [hsl, setHsl] = useState('216°, 85%, 39%');
  const [copiedKey, setCopiedKey] = useState(null);

  const hexToRgb = (h) => {
    let r = 0, g = 0, b = 0;
    if (h.length === 4) {
      r = parseInt(h[1] + h[1], 16);
      g = parseInt(h[2] + h[2], 16);
      b = parseInt(h[3] + h[3], 16);
    } else if (h.length === 7) {
      r = parseInt(h.substring(1, 3), 16);
      g = parseInt(h.substring(3, 5), 16);
      b = parseInt(h.substring(5, 7), 16);
    }
    return { r, g, b };
  };

  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
      let d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  useEffect(() => {
    const { r, g, b } = hexToRgb(hex);
    setRgb(`${r}, ${g}, ${b}`);
    const { h, s, l } = rgbToHsl(r, g, b);
    setHsl(`${h}°, ${s}%, ${l}%`);
  }, [hex]);

  const copy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Color Picker & Palet Warna CSS/HEX</h1>
      <p className="text-gray-500 mb-6">Alat seleksi warna (color picker) untuk web developer dan desainer grafis. Dapatkan kode HEX, RGB, dan HSL.</p>
      
      <div className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
        {/* Glow effect background */}
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none transition-colors duration-500" style={{ backgroundColor: hex }}></div>
        
        {/* Picker Side */}
        <div className="flex flex-col items-center w-full md:w-1/2 z-10">
          <div 
            className="w-48 h-48 rounded-full mb-6 shadow-inner border-4 border-white transition-colors duration-200"
            style={{ backgroundColor: hex, boxShadow: `0 10px 25px -5px ${hex}80` }}
          ></div>
          <div className="relative w-full max-w-[200px]">
            <input 
              type="color" 
              value={hex} 
              onChange={(e) => setHex(e.target.value)}
              className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10"
              title="Klik untuk memilih warna"
            />
            <div className="w-full py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-center font-semibold text-gray-700 transition-colors flex justify-center items-center gap-2">
              <Palette size={18} className="text-gray-500" /> Ketuk untuk Memilih
            </div>
          </div>
        </div>

        {/* Values Side */}
        <div className="w-full md:w-1/2 space-y-4 z-10">
          {[
            { label: 'HEX', value: hex.toUpperCase(), key: 'hex' },
            { label: 'RGB', value: `rgb(${rgb})`, key: 'rgb' },
            { label: 'HSL', value: `hsl(${hsl})`, key: 'hsl' }
          ].map((item) => (
            <div key={item.key} className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-purple-200 transition-colors group">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-gray-400 tracking-wider">{item.label}</span>
                <button 
                  onClick={() => copy(item.value, item.key)} 
                  className="text-gray-400 hover:text-purple-600 transition-colors p-1"
                  title={`Copy ${item.label}`}
                >
                  {copiedKey === item.key ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                </button>
              </div>
              <p className="font-mono text-lg font-semibold text-gray-800">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
