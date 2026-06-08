import { useState, useRef } from 'react';
import { Upload, Palette } from 'lucide-react';

export default function ImgToColor() {
  const [colors, setColors] = useState([]);
  const [imageSrc, setImageSrc] = useState(null);
  const canvasRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { setImageSrc(ev.target.result); extractColors(ev.target.result); };
    reader.readAsDataURL(file);
  };

  const extractColors = (src) => {
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const map = {};
      for (let i = 0; i < data.length; i += 40) {
        const r = Math.round(data[i] / 32) * 32;
        const g = Math.round(data[i + 1] / 32) * 32;
        const b = Math.round(data[i + 2] / 32) * 32;
        const key = `${r},${g},${b}`;
        map[key] = (map[key] || 0) + 1;
      }
      const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([rgb]) => {
        const [r, g, b] = rgb.split(',').map(Number);
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
      });
      setColors(sorted);
    };
    img.src = src;
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Image to Color Palette</h1>
      <p className="text-gray-500 mb-6">Ekstrak palet warna dominan dari gambar Anda.</p>
      <div className="bg-white p-6 rounded-2xl shadow border">
        <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 cursor-pointer hover:border-blue-400 hover:bg-gray-50 transition-all">
          <Upload size={40} className="text-gray-400 mb-3" />
          <span className="text-gray-500 font-semibold">Pilih atau drop gambar</span>
          <input type="file" className="hidden" accept="image/*" onChange={handleFile} />
        </label>
        {imageSrc && <div className="mt-6"><img src={imageSrc} alt="Preview" className="max-h-60 mx-auto rounded-lg shadow" /></div>}
        <canvas ref={canvasRef} className="hidden" />
        {colors.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-3 flex items-center gap-1"><Palette size={16} /> Palet Warna Dominan</h3>
            <div className="grid grid-cols-4 gap-3">
              {colors.map((hex, i) => (
                <button key={i} onClick={() => navigator.clipboard.writeText(hex)} className="flex flex-col items-center gap-2 p-3 rounded-xl border hover:shadow-md transition-all" title="Klik untuk menyalin">
                  <div className="w-full h-16 rounded-lg shadow-inner" style={{ backgroundColor: hex }} />
                  <span className="text-xs font-mono text-gray-600">{hex.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
