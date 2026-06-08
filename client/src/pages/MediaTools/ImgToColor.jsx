import { useState, useRef, useEffect } from 'react';
import { Upload, Palette, Crosshair, Copy, Check, MousePointer2 } from 'lucide-react';

export default function ImgToColor() {
  const [colors, setColors] = useState([]);
  const [imageSrc, setImageSrc] = useState(null);
  const [pickedColor, setPickedColor] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const [isPickMode, setIsPickMode] = useState(false);
  const [hoverColor, setHoverColor] = useState(null);
  
  // Posisi kursor relatif terhadap viewport untuk floating magnifier
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 }); 
  const [isHovering, setIsHovering] = useState(false);

  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const zoomCanvasRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { 
      setImageSrc(ev.target.result); 
      setPickedColor(null);
      setIsPickMode(false);
    };
    reader.readAsDataURL(file);
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const extractColorsAndDraw = () => {
    if (!imageSrc || !canvasRef.current || !imageRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const img = imageRef.current;
    
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    
    // Extract palette (16 colors)
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const map = {};
    const step = Math.ceil((canvas.width * canvas.height) / 10000) * 4; 
    
    for (let i = 0; i < data.length; i += step) {
      if (data[i + 3] < 128) continue;
      const r = Math.round(data[i] / 24) * 24;
      const g = Math.round(data[i + 1] / 24) * 24;
      const b = Math.round(data[i + 2] / 24) * 24;
      const key = `${r},${g},${b}`;
      map[key] = (map[key] || 0) + 1;
    }
    
    const sorted = Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 16)
      .map(([rgb]) => {
        const [r, g, b] = rgb.split(',').map(Number);
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
      });
      
    setColors(sorted);
  };

  const getPixelAndZoom = (e) => {
    if (!isPickMode || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const clientX = e.clientX;
    const clientY = e.clientY;
    
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;
    
    // Set viewport position for the magnifier to follow cursor
    setCursorPos({ x: clientX, y: clientY });
    
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    // Get single pixel color
    try {
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      const hex = `#${pixel[0].toString(16).padStart(2, '0')}${pixel[1].toString(16).padStart(2, '0')}${pixel[2].toString(16).padStart(2, '0')}`.toUpperCase();
      setHoverColor(hex);
      
      // Update Zoom Canvas (Magnifier)
      if (zoomCanvasRef.current) {
        const zCtx = zoomCanvasRef.current.getContext('2d', { willReadFrequently: true });
        zCtx.imageSmoothingEnabled = false; // Pixelated zoom
        
        // Bersihkan area
        zCtx.clearRect(0, 0, 120, 120);
        
        // Ambil area 15x15 dari gambar asli dan gambar diperbesar ke 120x120 (zoom 8x)
        zCtx.drawImage(canvas, x - 7.5, y - 7.5, 15, 15, 0, 0, 120, 120);
        
        // Gambar crosshair / kotak bidikan di tengah
        zCtx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        zCtx.lineWidth = 1;
        zCtx.strokeRect(56, 56, 8, 8); // 8x8 pixel in the center (representing the 1 picked pixel)
        zCtx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
        zCtx.strokeRect(55, 55, 10, 10);
      }
    } catch (e) {
      // Out of bounds
    }
  };

  const handleCanvasClick = (e) => {
    if (!isPickMode || !hoverColor) return;
    setPickedColor(hoverColor);
    setIsPickMode(false); // Matikan pick mode setelah berhasil memilih
  };

  return (
    <div className="max-w-5xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Ekstrak Kode Warna dari Gambar (Image Color Picker)</h1>
      <p className="text-gray-500 mb-6">Ambil kode warna spesifik (HEX/RGB) langsung dari dalam gambar atau foto. Pengekstrak palet warna otomatis.</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative">
        {/* Kiri: Upload & Canvas */}
        <div className="lg:col-span-8 bg-white p-5 rounded-2xl shadow-sm border border-gray-200 flex flex-col">
          {!imageSrc ? (
            <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-16 cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all">
              <Upload size={48} className="text-purple-400 mb-4" />
              <span className="text-gray-700 font-semibold mb-1">Pilih atau Tarik Gambar</span>
              <span className="text-gray-400 text-sm">Mendukung JPG, PNG, WebP</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleFile} />
            </label>
          ) : (
            <div className="flex flex-col items-center w-full">
              
              {/* Toolbar Atas Gambar */}
              <div className="w-full flex justify-between items-center mb-4">
                <button 
                  onClick={() => setIsPickMode(!isPickMode)} 
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm ${isPickMode ? 'bg-purple-600 text-white shadow-purple-200 border border-purple-700' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-purple-300'}`}
                >
                  <Crosshair size={18} className={isPickMode ? 'animate-pulse' : ''} />
                  {isPickMode ? 'Mode Bidik Aktif' : 'Pilih Warna (Eyedropper)'}
                </button>
                
                <button onClick={() => { setImageSrc(null); setColors([]); setPickedColor(null); setIsPickMode(false); }} className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-semibold hover:bg-red-100 text-sm transition-colors border border-red-100">
                  Hapus Gambar
                </button>
              </div>

              {/* Canvas Area */}
              <div 
                className={`w-full relative group rounded-xl overflow-hidden bg-checkerboard border border-gray-200 flex justify-center ${isPickMode ? 'cursor-crosshair' : 'cursor-default'}`}
                onMouseMove={getPixelAndZoom}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                {/* CSS pattern for transparent background checking */}
                <style>{`.bg-checkerboard { background-image: linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f0f0f0 75%), linear-gradient(-45deg, transparent 75%, #f0f0f0 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px; }`}</style>
                
                <img ref={imageRef} src={imageSrc} className="hidden" alt="Original" onLoad={extractColorsAndDraw} />
                <canvas 
                  ref={canvasRef} 
                  onClick={handleCanvasClick}
                  className="max-w-full max-h-[500px] object-contain shadow-lg" 
                />
                
                {/* Overlay instruksi jika belum aktif pick mode */}
                {!isPickMode && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity pointer-events-none">
                    <div className="bg-white/95 text-gray-800 px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-xl border border-white/50">
                      <MousePointer2 size={16} className="text-purple-600" /> Klik "Pilih Warna" di atas untuk membidik
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Kanan: Hasil Pick & Palet */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Eyedropper Result Box */}
          <div className={`bg-white p-5 rounded-2xl shadow-sm border transition-colors ${isPickMode ? 'border-purple-400 ring-2 ring-purple-100' : 'border-gray-200'}`}>
             <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2"><Crosshair size={16} className="text-purple-600" /> Hasil Pick Warna</h3>
             {pickedColor ? (
               <div className="flex items-center gap-4">
                 <div className="w-16 h-16 rounded-xl shadow-inner border border-gray-100 shrink-0 transition-colors duration-300" style={{ backgroundColor: pickedColor }}></div>
                 <div className="flex-1">
                   <p className="font-mono text-xl font-bold text-gray-800">{pickedColor}</p>
                   <button 
                     onClick={() => copyToClipboard(pickedColor, 'pick')} 
                     className="mt-2 text-xs font-bold px-4 py-2 bg-purple-50 hover:bg-purple-100 rounded-lg text-purple-700 flex items-center gap-2 transition-colors border border-purple-100"
                   >
                     {copiedKey === 'pick' ? <><Check size={14} /> Tersalin</> : <><Copy size={14} /> Salin HEX</>}
                   </button>
                 </div>
               </div>
             ) : (
               <div className="h-20 flex flex-col items-center justify-center border-2 border-dashed border-purple-100 rounded-xl bg-purple-50/30">
                 {isPickMode ? (
                   <p className="text-xs font-semibold text-purple-600 text-center px-4 animate-pulse">Arahkan kursor ke gambar dan klik untuk mengambil warna.</p>
                 ) : (
                   <p className="text-xs text-gray-400 text-center px-4">Belum ada warna yang dipilih.</p>
                 )}
               </div>
             )}
          </div>

          {/* Extracted Palette */}
          {colors.length > 0 && (
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2"><Palette size={16} className="text-purple-600" /> 16 Warna Dominan</h3>
              <div className="grid grid-cols-4 gap-2">
                {colors.map((hex, i) => (
                  <button 
                    key={i} 
                    onClick={() => copyToClipboard(hex, `pal-${i}`)} 
                    className="group relative flex flex-col items-center gap-1.5 p-2 rounded-xl border border-gray-100 hover:border-purple-300 hover:shadow-md transition-all" 
                    title="Klik untuk menyalin"
                  >
                    <div className="w-full aspect-square rounded-lg shadow-inner" style={{ backgroundColor: hex }} />
                    <span className="text-[10px] font-mono text-gray-500 group-hover:text-purple-700 font-medium">
                      {copiedKey === `pal-${i}` ? 'COPIED' : hex.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Magnifier Glass (Hanya tampil saat isPickMode & Hovering) */}
      {isPickMode && isHovering && hoverColor && (
        <div 
          className="fixed pointer-events-none z-50 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col items-center bg-white"
          style={{ 
            left: cursorPos.x + 20, // offset 20px agar tidak tertutup kursor
            top: cursorPos.y - 60,  // offset atas
            width: 120, 
            height: 120 
          }}
        >
          <canvas ref={zoomCanvasRef} width="120" height="120" className="w-full h-full rounded-full" />
          {/* Label warna kecil di bawah kaca pembesar */}
          <div className="absolute bottom-2 bg-black/70 text-white text-[10px] font-mono px-2 py-0.5 rounded-full font-bold backdrop-blur-sm">
            {hoverColor}
          </div>
        </div>
      )}
    </div>
  );
}
