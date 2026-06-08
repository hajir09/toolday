import { useState, useRef, useEffect } from 'react';
import { Activity, Upload, Download, Loader2, Monitor, Smartphone, Square as SquareIcon, Palette, Image as ImageIcon, Plus } from 'lucide-react';

const RATIOS = [
  { id: '16:9', label: '16:9 (YouTube)', width: 1920, height: 1080, icon: Monitor },
  { id: '9:16', label: '9:16 (TikTok/Reels)', width: 1080, height: 1920, icon: Smartphone },
  { id: '1:1', label: '1:1 (Instagram)', width: 1080, height: 1080, icon: SquareIcon },
];

const VISUAL_MODES = [
  { id: 0, name: 'Classic Bars', desc: 'Bar vertikal klasik dari bawah' },
  { id: 1, name: 'Symmetric Center', desc: 'Bar memantul dari tengah layar' },
  { id: 2, name: 'Radial Circle (NCS)', desc: 'Bar melingkar khas Trap Nation/NCS' },
  { id: 3, name: 'Smooth Wave', desc: 'Garis gelombang mulus bersambung' },
  { id: 4, name: 'Mountain Fill', desc: 'Gunung frekuensi solid & tebal' },
  { id: 5, name: 'Soundcloud Stream', desc: 'Garis tipis rapat atas-bawah' },
  { id: 6, name: 'Bass Pulse Sphere', desc: 'Bola glowing yang berdetak ikuti Bass' },
  { id: 7, name: 'Floating Particles', desc: 'Partikel titik yang melayang' },
  { id: 8, name: 'Neon Strings', desc: 'Tali neon yang meliuk-liuk' },
  { id: 9, name: 'Double Ring', desc: 'Dua cincin frekuensi yang berlawanan' },
];

const IMAGE_STYLES = [
  { id: 0, name: 'Background Blur', desc: 'Layar penuh buram + gelap (Estetik)' },
  { id: 1, name: 'Background Jelas', desc: 'Layar penuh HD + sedikit gelap' },
  { id: 2, name: 'Piringan Hitam (Vinyl)', desc: 'Bulat statis di tengah layar' },
  { id: 3, name: 'Vinyl Berputar', desc: 'Bulat di tengah terus berputar' },
  { id: 4, name: 'Cover Album Tengah', desc: 'Kotak statis di tengah' },
  { id: 5, name: 'Bass Bouncing Cover', desc: 'Kotak membesar ikuti irama Bass' },
  { id: 6, name: 'Mini Kiri Bawah', desc: 'Gaya playlist musik ala Spotify' },
  { id: 7, name: 'Mini Kiri Atas', desc: 'Kotak kecil di sudut kiri atas' },
  { id: 8, name: 'Mini Kanan Bawah', desc: 'Kotak kecil di sudut kanan bawah' },
  { id: 9, name: 'Logo Watermark', desc: 'Kanan atas transparan (50%)' },
];

const BACKGROUND_THEMES = [
  { id: 'slate', name: 'Dark Space', colors: ['#0f172a', '#020617'] },
  { id: 'purple', name: 'Midnight Purple', colors: ['#2e1065', '#000000'] },
  { id: 'cyberpunk', name: 'Cyberpunk', colors: ['#4c1d95', '#1e1b4b'] },
  { id: 'sunset', name: 'Neon Sunset', colors: ['#4a044e', '#000000'] },
  { id: 'emerald', name: 'Emerald Deep', colors: ['#064e3b', '#022c22'] },
  { id: 'ocean', name: 'Ocean Abyss', colors: ['#1e3a8a', '#0a0a0a'] },
  { id: 'crimson', name: 'Crimson Blood', colors: ['#7f1d1d', '#000000'] },
  { id: 'gold', name: 'Dark Gold', colors: ['#422006', '#000000'] },
  { id: 'black', name: 'Pure Black', colors: ['#000000', '#000000'] },
  { id: 'grey', name: 'Charcoal', colors: ['#27272a', '#09090b'] },
  { id: 'teal', name: 'Deep Teal', colors: ['#115e59', '#020617'] },
  { id: 'pink', name: 'Dark Rose', colors: ['#831843', '#000000'] },
  { id: 'radial_blue', name: 'Glow Blue', colors: ['#1d4ed8', '#020617'], radial: true },
  { id: 'radial_purple', name: 'Glow Purple', colors: ['#7e22ce', '#000000'], radial: true },
  { id: 'radial_red', name: 'Glow Red', colors: ['#b91c1c', '#000000'], radial: true },
];

export default function AudioVisualizer() {
  const [audioUrl, setAudioUrl] = useState(null);
  const [fileName, setFileName] = useState('audio-viz');
  const [ratio, setRatio] = useState(RATIOS[0]);
  const [modeId, setModeId] = useState(0);
  
  // Custom Background/Image logic
  const [bgThemeId, setBgThemeId] = useState('slate');
  const [bgImage, setBgImage] = useState(null);
  const [imageStyleId, setImageStyleId] = useState(0);
  
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const animationRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const destRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  
  const modeRef = useRef(modeId);
  const imgStyleRef = useRef(imageStyleId);
  const bgThemeRef = useRef(bgThemeId);
  const imgObjRef = useRef(null);
  const rotationRef = useRef(0);

  useEffect(() => { modeRef.current = modeId; }, [modeId]);
  useEffect(() => { imgStyleRef.current = imageStyleId; }, [imageStyleId]);
  useEffect(() => { bgThemeRef.current = bgThemeId; }, [bgThemeId]);

  const handleUploadAudio = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAudioUrl(URL.createObjectURL(file));
      setFileName(file.name.split('.')[0] || 'audio-viz');
    }
  };

  const handleUploadImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBgImage(url);
      const img = new Image();
      img.src = url;
      img.onload = () => { imgObjRef.current = img; };
    }
  };

  // Utility to draw image covering an area without distortion
  const drawImageCover = (ctx, img, x, y, w, h) => {
    const imgRatio = img.width / img.height;
    const targetRatio = w / h;
    let sw, sh, sx, sy;
    if (imgRatio > targetRatio) {
      sh = img.height; sw = sh * targetRatio;
      sx = (img.width - sw) / 2; sy = 0;
    } else {
      sw = img.width; sh = sw / targetRatio;
      sx = 0; sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  };

  useEffect(() => {
    if (audioUrl && canvasRef.current && audioRef.current && !audioContextRef.current) {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = audioCtx.createAnalyser();
      const source = audioCtx.createMediaElementSource(audioRef.current);
      const dest = audioCtx.createMediaStreamDestination();
      
      source.connect(analyser);
      analyser.connect(audioCtx.destination); 
      analyser.connect(dest); 
      
      analyser.fftSize = 256;
      
      audioContextRef.current = audioCtx;
      analyserRef.current = analyser;
      destRef.current = dest;

      const draw = () => {
        animationRef.current = requestAnimationFrame(draw);
        if (!analyserRef.current || !canvasRef.current) return;
        
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        
        if (modeRef.current === 8) analyserRef.current.getByteTimeDomainData(dataArray);
        else analyserRef.current.getByteFrequencyData(dataArray);
        
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const isPortrait = h > w;
        
        // --- 1. DRAW BACKGROUND (Base or Image) ---
        // Base dark gradient based on theme
        const theme = BACKGROUND_THEMES.find(t => t.id === bgThemeRef.current) || BACKGROUND_THEMES[0];
        let bgStyle;
        if (theme.radial) {
          bgStyle = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h));
        } else {
          bgStyle = ctx.createLinearGradient(0, 0, 0, h);
        }
        bgStyle.addColorStop(0, theme.colors[0]);
        bgStyle.addColorStop(1, theme.colors[1]);
        ctx.fillStyle = bgStyle;
        ctx.fillRect(0, 0, w, h);

        const img = imgObjRef.current;
        const styleId = imgStyleRef.current;

        if (img) {
          if (styleId === 0) {
            // Background Blur
            ctx.filter = 'blur(30px) brightness(0.4)';
            drawImageCover(ctx, img, -50, -50, w+100, h+100);
            ctx.filter = 'none';
          } else if (styleId === 1) {
            // Background Clear
            ctx.filter = 'brightness(0.6)'; // darken slightly for viz visibility
            drawImageCover(ctx, img, 0, 0, w, h);
            ctx.filter = 'none';
          }
        }

        // --- 2. DRAW VISUALIZER ---
        const maxBar = isPortrait ? w * 0.8 : h * 0.7;
        const mode = modeRef.current;
        
        // Calculate bass (for modes that need it)
        let bassSum = 0;
        for(let i=0; i<20; i++) bassSum += dataArray[i]; 
        const avgBass = bassSum / 20;

        if (mode === 0) {
          const barWidth = (w / bufferLength) * 2.2;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * maxBar;
            ctx.fillStyle = `rgb(${dataArray[i] + 50}, 100, 250)`;
            ctx.beginPath();
            ctx.roundRect(x, h - barHeight, barWidth - 2, barHeight || 2, [10, 10, 0, 0]);
            ctx.fill();
            x += barWidth;
          }
        } 
        else if (mode === 1) {
          const barWidth = (w / bufferLength) * 2;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * (maxBar * 0.8);
            ctx.fillStyle = `rgb(50, ${dataArray[i] + 50}, 200)`;
            ctx.beginPath();
            ctx.roundRect(x, cy - barHeight/2, barWidth - 2, barHeight || 2, 10);
            ctx.fill();
            x += barWidth;
          }
        }
        else if (mode === 2) {
          const radius = isPortrait ? w * 0.2 : h * 0.25;
          ctx.save();
          ctx.translate(cx, cy);
          for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * (maxBar * 0.5);
            const angle = (i * 2 * Math.PI) / bufferLength;
            ctx.rotate(angle);
            ctx.fillStyle = `rgb(250, ${100 + dataArray[i]/2}, 50)`;
            ctx.beginPath();
            ctx.roundRect(-2, radius, 4, barHeight || 2, 5);
            ctx.fill();
            ctx.rotate(-angle);
          }
          ctx.beginPath();
          ctx.arc(0, 0, radius - 5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(2, 6, 23, 0.5)';
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.strokeStyle = '#f43f5e';
          ctx.stroke();
          ctx.restore();
        }
        else if (mode === 3) {
          ctx.lineWidth = 6;
          ctx.strokeStyle = '#06b6d4'; 
          ctx.beginPath();
          const sliceWidth = w * 1.0 / bufferLength;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 255;
            const y = h - (v * maxBar);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            x += sliceWidth;
          }
          ctx.stroke();
        }
        else if (mode === 4) {
          ctx.beginPath();
          ctx.moveTo(0, h);
          const sliceWidth = w * 1.0 / bufferLength;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 255;
            const y = h - (v * maxBar);
            ctx.lineTo(x, y);
            x += sliceWidth;
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          const grad = ctx.createLinearGradient(0, h - maxBar, 0, h);
          grad.addColorStop(0, 'rgba(168, 85, 247, 0.8)');
          grad.addColorStop(1, 'rgba(168, 85, 247, 0.1)');
          ctx.fillStyle = grad;
          ctx.fill();
        }
        else if (mode === 5) {
          const barWidth = w / bufferLength;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * (maxBar * 0.9);
            ctx.fillStyle = '#f97316'; 
            ctx.fillRect(x, cy - barHeight/2, barWidth * 0.6, barHeight || 1);
            x += barWidth;
          }
        }
        else if (mode === 6) {
          const baseRadius = isPortrait ? w * 0.15 : h * 0.2;
          const pulseRadius = baseRadius + (avgBass / 255) * baseRadius * 1.5;
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, pulseRadius);
          grad.addColorStop(0, '#ec4899');
          grad.addColorStop(1, 'rgba(236, 72, 153, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, pulseRadius, 0, Math.PI * 2);
          ctx.fill();
        }
        else if (mode === 7) {
          const sliceWidth = w * 1.0 / bufferLength;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 255;
            const y = h - (v * maxBar) - 20; 
            const size = 3 + (v * 15);
            ctx.fillStyle = `hsl(${(i/bufferLength)*360}, 80%, 60%)`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI*2);
            ctx.fill();
            x += sliceWidth;
          }
        }
        else if (mode === 8) {
          ctx.lineWidth = 4;
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#10b981'; 
          ctx.strokeStyle = '#34d399';
          ctx.beginPath();
          const sliceWidth = w * 1.0 / bufferLength;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 128.0; 
            const y = v * cy;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            x += sliceWidth;
          }
          ctx.stroke();
          ctx.shadowBlur = 0; 
        }
        else if (mode === 9) {
          const radiusInner = isPortrait ? w * 0.15 : h * 0.2;
          const radiusOuter = radiusInner + 40;
          ctx.save();
          ctx.translate(cx, cy);
          for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * 80;
            const angle = (i * 2 * Math.PI) / bufferLength;
            ctx.rotate(angle);
            ctx.fillStyle = '#6366f1'; 
            ctx.fillRect(-2, radiusOuter, 4, barHeight || 2);
            ctx.fillStyle = '#eab308'; 
            ctx.fillRect(-2, radiusInner - (barHeight || 2), 4, barHeight || 2);
            ctx.rotate(-angle);
          }
          ctx.restore();
        }

        // --- 3. DRAW FOREGROUND IMAGE ---
        if (img && styleId >= 2) {
          ctx.save();
          const baseSize = isPortrait ? w * 0.4 : h * 0.4;
          
          if (styleId === 2 || styleId === 3) {
             // 2: Static Circle, 3: Spin Circle
             ctx.translate(cx, cy);
             if (styleId === 3 && !audioRef.current.paused) {
                rotationRef.current += 0.005;
             }
             ctx.rotate(rotationRef.current);
             
             ctx.beginPath();
             ctx.arc(0, 0, baseSize/2, 0, Math.PI * 2);
             ctx.clip();
             drawImageCover(ctx, img, -baseSize/2, -baseSize/2, baseSize, baseSize);
          } 
          else if (styleId === 4) {
             // Center Square
             const sz = baseSize;
             drawImageCover(ctx, img, cx - sz/2, cy - sz/2, sz, sz);
          }
          else if (styleId === 5) {
             // Center Square Pulse
             const pulseSz = baseSize + (avgBass / 255) * (baseSize * 0.4);
             drawImageCover(ctx, img, cx - pulseSz/2, cy - pulseSz/2, pulseSz, pulseSz);
          }
          else if (styleId === 6) {
             // Bottom Left Mini
             const sz = isPortrait ? w * 0.25 : h * 0.25;
             drawImageCover(ctx, img, 40, h - sz - 40, sz, sz);
          }
          else if (styleId === 7) {
             // Top Left Mini
             const sz = isPortrait ? w * 0.25 : h * 0.25;
             drawImageCover(ctx, img, 40, 40, sz, sz);
          }
          else if (styleId === 8) {
             // Bottom Right Mini
             const sz = isPortrait ? w * 0.25 : h * 0.25;
             drawImageCover(ctx, img, w - sz - 40, h - sz - 40, sz, sz);
          }
          else if (styleId === 9) {
             // Watermark Top Right
             ctx.globalAlpha = 0.5;
             const sz = isPortrait ? w * 0.15 : h * 0.15;
             drawImageCover(ctx, img, w - sz - 40, 40, sz, sz);
             ctx.globalAlpha = 1.0;
          }
          
          ctx.restore();
        }
      };
      
      draw();
    }
    
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [audioUrl]);

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.width = ratio.width;
      canvasRef.current.height = ratio.height;
    }
  }, [ratio, audioUrl]);

  const handleExport = () => {
    if (!audioRef.current || !canvasRef.current || !destRef.current) return;
    const audio = audioRef.current;
    const canvas = canvasRef.current;

    setExporting(true);
    setProgress(0);
    chunksRef.current = [];

    audio.pause();
    audio.currentTime = 0;

    const videoStream = canvas.captureStream(30); 
    const audioStream = destRef.current.stream;
    
    const combinedStream = new MediaStream([
      ...videoStream.getVideoTracks(),
      ...audioStream.getAudioTracks()
    ]);

    try {
      mediaRecorderRef.current = new MediaRecorder(combinedStream, { mimeType: 'video/webm;codecs=vp9,opus' });
    } catch (e) {
      mediaRecorderRef.current = new MediaRecorder(combinedStream); 
    }

    mediaRecorderRef.current.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };

    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileName}-visualizer.webm`;
      a.click();
      URL.revokeObjectURL(url);
      setExporting(false);
      setProgress(0);
    };

    const onTimeUpdate = () => {
      if (audio.duration) setProgress(Math.round((audio.currentTime / audio.duration) * 100));
    };

    const onEnded = () => {
      if (mediaRecorderRef.current.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    audio.play().then(() => {
      mediaRecorderRef.current.start();
    }).catch(err => {
      alert("Gagal memutar audio untuk merekam.");
      setExporting(false);
    });
  };

  return (
    <div className="max-w-6xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Audio Visualizer Maker 4K Gratis | Spektrum Musik</h1>
      <p className="text-gray-500 mb-6">Buat video spektrum gelombang audio/musik (visualizer) estetik 4K untuk YouTube/TikTok. Mendukung logo/cover album tanpa perlu install software editing berat.</p>
      
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center">
        {!audioUrl ? (
          <div className="w-full border-2 border-dashed border-gray-200 rounded-xl p-16 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-6">
              <Upload size={36} />
            </div>
            <p className="text-xl font-bold text-gray-800 mb-2">Pilih File Lagu / Audio</p>
            <p className="text-gray-500 mb-6">MP3, WAV, atau OGG didukung. Semua proses dilakukan di browser Anda.</p>
            <label className="px-8 py-3.5 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl cursor-pointer hover:from-rose-700 hover:to-pink-700 font-bold shadow-lg shadow-rose-200 transition-all hover:scale-105 active:scale-95">
              Cari Audio...
              <input type="file" accept="audio/*" className="hidden" onChange={handleUploadAudio} />
            </label>
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Kolom Kiri: Canvas & Player */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="relative bg-gray-100/50 rounded-2xl p-4 flex items-center justify-center overflow-hidden border border-gray-100 min-h-[400px]">
                <div 
                  className={`relative shadow-2xl bg-[#0f172a] rounded-lg overflow-hidden flex items-center justify-center transition-all duration-500 ${exporting ? 'opacity-50' : ''}`}
                  style={{ 
                    aspectRatio: `${ratio.width}/${ratio.height}`, 
                    maxHeight: '450px',
                    width: ratio.width > ratio.height ? '100%' : 'auto'
                  }}
                >
                  <canvas 
                    ref={canvasRef} 
                    className="w-full h-full object-cover" 
                  />
                </div>

                {exporting && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md z-10 rounded-2xl">
                    <Loader2 size={56} className="text-rose-500 animate-spin mb-4" />
                    <p className="text-white font-bold text-2xl mb-2">Merekam Video... {progress}%</p>
                    <p className="text-rose-200 text-sm text-center max-w-sm">Audio sedang diputar dari awal untuk direkam secara live. Mohon jangan tutup tab ini.</p>
                    <div className="w-80 h-3 bg-gray-800 rounded-full mt-6 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                    </div>
                  </div>
                )}
              </div>

              <audio ref={audioRef} src={audioUrl} controls={!exporting} className="w-full outline-none" onPlay={() => audioContextRef.current?.resume()} />
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={handleExport} 
                  disabled={exporting}
                  className="flex-1 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 disabled:opacity-50 transition-all"
                >
                  {exporting ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
                  {exporting ? 'Sedang Memproses Video...' : 'Download / Ekspor ke Video WebM'}
                </button>
                <button 
                  onClick={() => { 
                    setAudioUrl(null); 
                    setBgImage(null);
                    imgObjRef.current = null;
                    if(audioContextRef.current) { audioContextRef.current.close(); audioContextRef.current = null; }
                  }} 
                  disabled={exporting}
                  className="py-3.5 px-8 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-xl font-bold transition-colors disabled:opacity-50"
                >
                  Tutup
                </button>
              </div>
            </div>

            {/* Kolom Kanan: Mode Settings */}
            <div className="lg:col-span-4 bg-gray-50 border border-gray-100 p-5 rounded-2xl flex flex-col max-h-[650px] overflow-hidden">
              
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6">
                
                {/* Image Uploader & Style */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <ImageIcon size={14} /> Tambahkan Gambar Cover
                  </label>
                  {!bgImage ? (
                    <label className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors text-gray-500">
                      <Plus size={20} className="mb-1" />
                      <span className="text-xs font-bold">Pilih Gambar</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleUploadImage} disabled={exporting} />
                    </label>
                  ) : (
                    <div className="space-y-3">
                      <div className="relative group rounded-xl overflow-hidden border border-gray-200 h-24 bg-gray-200 flex justify-center items-center">
                        <img src={bgImage} alt="Cover" className="w-full h-full object-cover" />
                        <button onClick={() => { setBgImage(null); imgObjRef.current = null; }} className="absolute inset-0 bg-red-600/80 text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          Hapus Gambar
                        </button>
                      </div>
                      <select 
                        value={imageStyleId} 
                        onChange={(e) => setImageStyleId(Number(e.target.value))}
                        disabled={exporting}
                        className="w-full p-2.5 text-sm font-semibold border border-gray-300 rounded-xl outline-none focus:border-indigo-500"
                      >
                        {IMAGE_STYLES.map(style => (
                          <option key={style.id} value={style.id}>{style.name}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <hr className="border-gray-200" />

                {/* Background Theme Selector */}
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 block">Warna Latar (Background)</label>
                  <select 
                    value={bgThemeId} 
                    onChange={(e) => setBgThemeId(e.target.value)}
                    disabled={exporting}
                    className="w-full p-3 text-sm font-semibold border border-gray-300 rounded-xl outline-none focus:border-indigo-500 bg-white"
                  >
                    {BACKGROUND_THEMES.map(theme => (
                      <option key={theme.id} value={theme.id}>{theme.name}</option>
                    ))}
                  </select>
                </div>

                <hr className="border-gray-200" />

                {/* Ratio Selector */}
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 block">Rasio Video (Aspek)</label>
                  <div className="flex flex-col gap-2">
                    {RATIOS.map((r) => {
                      const Icon = r.icon;
                      const active = ratio.id === r.id;
                      return (
                        <button 
                          key={r.id} 
                          onClick={() => setRatio(r)}
                          disabled={exporting}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${active ? 'bg-white border-rose-400 text-rose-600 shadow-sm' : 'bg-transparent border-transparent text-gray-600 hover:bg-gray-100'} disabled:opacity-50`}
                        >
                          <Icon size={18} className={active ? 'text-rose-500' : 'text-gray-400'} /> {r.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <hr className="border-gray-200" />

                {/* Visualizer Models */}
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 block flex items-center gap-2">
                    <Palette size={14} /> 10 Model Visualizer
                  </label>
                  <div className="space-y-2">
                    {VISUAL_MODES.map((mode) => {
                      const active = modeId === mode.id;
                      return (
                        <button 
                          key={mode.id}
                          onClick={() => setModeId(mode.id)}
                          disabled={exporting}
                          className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${active ? 'bg-rose-50 border-rose-200' : 'bg-white border-gray-100 hover:border-gray-300'} disabled:opacity-50`}
                        >
                          <p className={`font-bold text-sm ${active ? 'text-rose-700' : 'text-gray-800'}`}>{mode.name}</p>
                          <p className={`text-xs mt-0.5 ${active ? 'text-rose-500' : 'text-gray-400'}`}>{mode.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
