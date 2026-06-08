import { useState, useRef, useEffect } from 'react';
import { Download, Settings2, Image as ImageIcon, Trash2, Palette, Sliders, ChevronDown, ChevronUp, Layers } from 'lucide-react';

const modes = [
  { id: 'text', label: 'Teks / URL' },
  { id: 'wifi', label: 'WiFi' },
];

const PRESET_THEMES = [
  { id: 'classic', name: 'Klasik', fg: '#000000', fg2: '#000000', bg: '#ffffff', grad: 'solid' },
  { id: 'dark', name: 'Dark Mode', fg: '#ffffff', fg2: '#ffffff', bg: '#111827', grad: 'solid' },
  { id: 'ocean', name: 'Samudra', fg: '#0284c7', fg2: '#1e3a8a', bg: '#e0f2fe', grad: 'linear-vertical' },
  { id: 'fire', name: 'Api Menyala', fg: '#f97316', fg2: '#dc2626', bg: '#fff7ed', grad: 'linear-vertical' },
  { id: 'neon', name: 'Neon Hijau', fg: '#84cc16', fg2: '#16a34a', bg: '#022c22', grad: 'radial' },
  { id: 'cyber', name: 'Cyberpunk', fg: '#d946ef', fg2: '#3b82f6', bg: '#1e1b4b', grad: 'linear-horizontal' },
];

export default function QrText() {
  const [mode, setMode] = useState('text');
  const [text, setText] = useState('');
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [encryption, setEncryption] = useState('WPA');
  
  // Advanced Settings State
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [logoUrl, setLogoUrl] = useState(null);
  const [logoSize, setLogoSize] = useState(0.4); // 0.1 to 0.8
  
  // Color & Style States
  const [fgColor, setFgColor] = useState('#000000');
  const [fgColor2, setFgColor2] = useState('#000000'); // for gradient
  const [bgColor, setBgColor] = useState('#ffffff');
  const [gradientType, setGradientType] = useState('solid'); // solid, linear-vertical, linear-horizontal, radial
  const [dotType, setDotType] = useState('square'); // square, rounded, dots, classy, classy-rounded, extra-rounded
  const [cornerType, setCornerType] = useState('square'); // square, dot, extra-rounded
  const [errorLevel, setErrorLevel] = useState('M'); // L, M, Q, H

  const qrRef = useRef(null);
  const qrCodeInstance = useRef(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  // Inject qr-code-styling script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/qr-code-styling@1.6.0-rc.1/lib/qr-code-styling.js";
    script.async = true;
    script.onload = () => {
       qrCodeInstance.current = new window.QRCodeStyling({
         width: 280,
         height: 280,
         margin: 5,
         imageOptions: { crossOrigin: "anonymous", margin: 8 }
       });
       if (qrRef.current) {
          qrCodeInstance.current.append(qrRef.current);
       }
       setScriptLoaded(true);
    };
    document.body.appendChild(script);
  }, []);

  const getQrValue = () => {
    if (mode === 'wifi') {
      if (!ssid) return '';
      return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
    }
    return text;
  };

  const qrValue = getQrValue();

  // Update QR Code whenever props change
  useEffect(() => {
    if (!scriptLoaded || !qrCodeInstance.current) return;
    
    if (!qrValue) {
       if (qrRef.current) qrRef.current.innerHTML = '';
       return;
    } else {
       if (qrRef.current && qrRef.current.innerHTML === '') {
           qrCodeInstance.current.append(qrRef.current);
       }
    }

    let dotsOptions = { type: dotType, color: fgColor };
    
    if (gradientType !== 'solid') {
       let rotation = 0;
       let gType = "linear";
       if (gradientType === 'linear-vertical') rotation = Math.PI / 2;
       else if (gradientType === 'linear-horizontal') rotation = 0;
       else if (gradientType === 'radial') gType = "radial";
       
       dotsOptions.gradient = {
         type: gType,
         rotation: rotation,
         colorStops: [{ offset: 0, color: fgColor }, { offset: 1, color: fgColor2 }]
       };
    }

    qrCodeInstance.current.update({
      data: qrValue,
      image: logoUrl || "",
      imageOptions: { crossOrigin: "anonymous", margin: 8, imageSize: logoSize },
      dotsOptions: dotsOptions,
      cornersSquareOptions: { type: cornerType, color: fgColor },
      cornersDotOptions: { type: "dot", color: fgColor },
      backgroundOptions: { color: bgColor },
      qrOptions: { errorCorrectionLevel: errorLevel }
    });

  }, [qrValue, logoUrl, logoSize, fgColor, fgColor2, bgColor, gradientType, dotType, cornerType, errorLevel, scriptLoaded]);

  const handleUploadLogo = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoUrl(URL.createObjectURL(file));
      setErrorLevel('H');
    }
  };

  const applyTheme = (t) => {
    setFgColor(t.fg);
    setFgColor2(t.fg2);
    setBgColor(t.bg);
    setGradientType(t.grad);
  };

  const downloadQr = () => {
    if (!qrCodeInstance.current) return;
    qrCodeInstance.current.download({ name: `QR_Code_${Date.now()}`, extension: "png" });
  };

  const handleReset = () => {
    setLogoUrl(null);
    setLogoSize(0.4);
    setFgColor('#000000');
    setFgColor2('#000000');
    setBgColor('#ffffff');
    setGradientType('solid');
    setDotType('square');
    setCornerType('square');
    setErrorLevel('M');
  };

  return (
    <div className="max-w-5xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">QR Code Generator Pro Gratis | Buat QR Code Custom HD</h1>
      <p className="text-gray-500 mb-8">Buat QR Code kustom HD dengan sisipan logo di tengah, gradasi warna estetik, dan berbagai bentuk pola/titik. Bebas watermark, tanpa batas expired, 100% gratis.</p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Kolom Kiri: Input & Pengaturan */}
        <div className="md:col-span-7 bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
          
          <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
            {modes.map(m => (
              <button 
                key={m.id} 
                onClick={() => setMode(m.id)} 
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${mode === m.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode === 'text' ? (
            <textarea
              className="w-full p-4 border border-gray-200 bg-gray-50 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none min-h-[140px] text-gray-800 transition-colors focus:bg-white"
              placeholder="Masukkan teks, URL website, atau nomor WhatsApp di sini..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          ) : (
            <div className="space-y-4 bg-gray-50 p-5 rounded-xl border border-gray-100">
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1 block">Nama WiFi (SSID)</label>
                <input type="text" placeholder="Contoh: WiFi Rumahku" value={ssid} onChange={(e) => setSsid(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1 block">Password WiFi</label>
                <input type="text" placeholder="Masukkan password rahasia..." value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1 block">Tipe Keamanan</label>
                <select value={encryption} onChange={(e) => setEncryption(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer">
                  <option value="WPA">WPA/WPA2 (Sangat Disarankan)</option>
                  <option value="WEP">WEP (Keamanan Lama)</option>
                  <option value="nopass">Tanpa Password (Bebas Akses)</option>
                </select>
              </div>
            </div>
          )}

          {/* Hook for Advanced Settings */}
          <button 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="w-full mt-6 py-3 border-2 border-dashed border-indigo-200 bg-indigo-50 text-indigo-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-100 transition-colors"
          >
            <Settings2 size={18} /> 
            {showAdvanced ? 'Tutup Pengaturan Lanjutan' : 'Styling & Logo QR Code (Pengaturan Lanjutan)'}
            {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {/* Advanced Settings Panel */}
          <div className={`mt-4 space-y-6 transition-all duration-300 overflow-hidden ${showAdvanced ? 'opacity-100 max-h-[1500px]' : 'opacity-0 max-h-0'}`}>
            
            <div className="flex justify-between items-center bg-indigo-50/50 p-3 rounded-xl border border-indigo-50">
              <span className="text-xs font-bold text-indigo-800">Mode Kustomisasi Aktif</span>
              <button onClick={handleReset} className="text-xs font-bold text-red-600 hover:text-red-700 bg-red-100 hover:bg-red-200 px-4 py-2 rounded-lg transition-colors flex items-center gap-1 shadow-sm">
                🔄 Reset Pengaturan
              </button>
            </div>

            {/* Logo Upload */}
            <div className="bg-white border border-gray-200 p-4 rounded-2xl">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                <ImageIcon size={14} /> Logo Tengah QR
              </label>
              {!logoUrl ? (
                <label className="w-full py-5 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-50 hover:border-indigo-300 transition-colors group">
                  <span className="text-sm font-bold text-gray-600">Klik untuk Upload Gambar/Logo</span>
                  <span className="text-xs text-gray-400 mt-1">PNG/JPG. Akan otomatis ditaruh di tengah.</span>
                  <input type="file" accept="image/png, image/jpeg" className="hidden" onChange={handleUploadLogo} />
                </label>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <img src={logoUrl} alt="Logo" className="w-12 h-12 rounded-lg object-cover shadow-sm border bg-white" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-800">Logo Aktif</p>
                    </div>
                    <button onClick={() => setLogoUrl(null)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Ukuran Logo</label>
                      <span className="text-xs font-bold text-indigo-600">{Math.round(logoSize * 100)}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.1" 
                      max="0.8" 
                      step="0.05" 
                      value={logoSize} 
                      onChange={(e) => setLogoSize(parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <p className="text-[10px] text-gray-400 mt-1">Semakin besar logo, pastikan "Kerapatan QR" disetel ke Sangat Rapat (H) agar tetap bisa discan.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Shape & Textures */}
            <div className="bg-white border border-gray-200 p-4 rounded-2xl">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Layers size={14} /> Tekstur & Bentuk Pola
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Bentuk Titik (Dots)</label>
                  <select value={dotType} onChange={e => setDotType(e.target.value)} className="w-full p-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50">
                    <option value="square">Kotak (Klasik)</option>
                    <option value="rounded">Membulat (Rounded)</option>
                    <option value="extra-rounded">Sangat Bulat</option>
                    <option value="classy">Classy (Keren)</option>
                    <option value="classy-rounded">Classy Membulat</option>
                    <option value="dots">Titik-titik Penuh (Dots)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Bentuk Sudut (Corners)</label>
                  <select value={cornerType} onChange={e => setCornerType(e.target.value)} className="w-full p-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50">
                    <option value="square">Kotak</option>
                    <option value="extra-rounded">Membulat Halus</option>
                    <option value="dot">Titik Besar</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Colors & Gradients */}
            <div className="bg-white border border-gray-200 p-4 rounded-2xl">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Palette size={14} /> Warna & Gradasi
              </label>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                {PRESET_THEMES.map(theme => (
                  <button 
                    key={theme.id}
                    onClick={() => applyTheme(theme)}
                    className="p-2 border border-gray-200 rounded-xl flex flex-col items-center gap-1 hover:border-indigo-400 hover:bg-indigo-50 transition-colors"
                  >
                    <div className="w-full h-6 rounded-md border border-gray-100 flex overflow-hidden">
                      <div className="w-1/2 h-full" style={{ backgroundColor: theme.fg }}></div>
                      <div className="w-1/2 h-full" style={{ backgroundColor: theme.bg }}></div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 text-center">{theme.name}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Tipe Warna (Gradient Mode)</label>
                  <select value={gradientType} onChange={e => setGradientType(e.target.value)} className="w-full p-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option value="solid">Warna Solid (1 Warna)</option>
                    <option value="linear-vertical">Gradasi Atas ke Bawah</option>
                    <option value="linear-horizontal">Gradasi Kiri ke Kanan</option>
                    <option value="radial">Gradasi Memusat (Radial)</option>
                  </select>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Warna Pola Utama</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={fgColor} onChange={e => setFgColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-none p-0" />
                    </div>
                  </div>
                  {gradientType !== 'solid' && (
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Warna Pola Kedua</label>
                      <div className="flex items-center gap-2">
                        <input type="color" value={fgColor2} onChange={e => setFgColor2(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-none p-0" />
                      </div>
                    </div>
                  )}
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Warna Latar (BG)</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-none p-0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Density & Quality */}
            <div className="bg-white border border-gray-200 p-4 rounded-2xl">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Sliders size={14} /> Kerapatan QR
              </label>
              <select value={errorLevel} onChange={e => setErrorLevel(e.target.value)} className="w-full p-3 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="L">Longgar (Tekstur Sedikit - Jangan pakai Logo)</option>
                <option value="M">Standar (Normal)</option>
                <option value="Q">Rapat (Bagus untuk stiker)</option>
                <option value="H">Sangat Rapat (Wajib jika pakai Logo - Terbaik)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Kolom Kanan: Hasil QR Code */}
        <div className="md:col-span-5 relative">
          <div className="sticky top-6 bg-gray-50 border border-gray-200 p-8 rounded-3xl flex flex-col items-center text-center min-h-[400px]">
            {!qrValue ? (
              <div className="flex-1 flex flex-col items-center justify-center opacity-50">
                <div className="w-32 h-32 border-4 border-dashed border-gray-300 rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-gray-400 font-bold text-sm">Pratinjau QR</span>
                </div>
                <p className="text-sm font-medium">Isi kolom di sebelah kiri untuk melihat hasil QR Code Anda.</p>
              </div>
            ) : (
              <>
                <div className="bg-white p-4 rounded-3xl shadow-xl border border-gray-100 mb-6 relative group flex items-center justify-center min-w-[280px] min-h-[280px]">
                  {/* Canvas will be injected here by qr-code-styling */}
                  <div ref={qrRef} className="rounded-xl overflow-hidden"></div>
                  
                  {/* Subtle scan line effect */}
                  <div className="absolute inset-4 bg-gradient-to-b from-transparent via-blue-400/20 to-transparent w-[calc(100%-32px)] h-2 animate-scan opacity-0 group-hover:opacity-100 pointer-events-none"></div>
                </div>

                <div className="w-full space-y-3">
                  <button 
                    onClick={downloadQr} 
                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-indigo-700 hover:to-blue-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
                  >
                    <Download size={20} /> Unduh QR Code (HD)
                  </button>
                  <p className="text-xs text-gray-400">Gambar akan diunduh dengan resolusi tinggi (Format PNG) dan siap untuk di-print.</p>
                </div>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
