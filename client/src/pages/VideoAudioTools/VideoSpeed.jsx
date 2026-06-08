import { useState, useRef, useEffect } from 'react';
import { FastForward, Upload, Download, Loader2, Clock } from 'lucide-react';

export default function VideoSpeed() {
  const [videoUrl, setVideoUrl] = useState(null);
  const [fileName, setFileName] = useState('video');
  const [speed, setSpeed] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [originalDuration, setOriginalDuration] = useState(0);
  
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoUrl(URL.createObjectURL(file));
      setFileName(file.name.split('.')[0] || 'video');
      setSpeed(1);
      setOriginalDuration(0);
    }
  };

  const handleSpeedChange = (e) => {
    const newSpeed = parseFloat(e.target.value);
    setSpeed(newSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = newSpeed;
    }
  };

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleExport = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    
    if (!video.captureStream && !video.mozCaptureStream) {
      alert("Browser Anda tidak mendukung ekspor video. Gunakan Chrome atau Firefox versi terbaru.");
      return;
    }

    setExporting(true);
    setProgress(0);
    chunksRef.current = [];

    video.currentTime = 0;
    video.playbackRate = speed;
    video.muted = false; 

    const stream = video.captureStream ? video.captureStream() : video.mozCaptureStream();
    
    const videoTracks = stream.getVideoTracks();
    if (videoTracks.length === 0) {
      alert("Gagal membaca track video.");
      setExporting(false);
      return;
    }

    try {
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
    } catch (e) {
      mediaRecorderRef.current = new MediaRecorder(stream);
    }

    mediaRecorderRef.current.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileName}-${speed}x.webm`;
      a.click();
      URL.revokeObjectURL(url);
      
      setExporting(false);
      setProgress(0);
    };

    const onTimeUpdate = () => {
      if (video.duration) {
        setProgress(Math.round((video.currentTime / video.duration) * 100));
      }
    };

    const onEnded = () => {
      if (mediaRecorderRef.current.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    video.play().then(() => {
      mediaRecorderRef.current.start();
    }).catch(err => {
      alert("Autoplay dicegah oleh browser. Gagal merekam.");
      setExporting(false);
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Pengubah Kecepatan Video (Fast/Slow Motion)</h1>
      <p className="text-gray-500 mb-6">Percepat atau perlambat video Anda tanpa harus menginstal software editing berat. Proses langsung di browser.</p>
      
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        {!videoUrl ? (
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
              <Upload size={28} />
            </div>
            <p className="font-semibold text-gray-700 mb-1">Pilih File Video</p>
            <p className="text-sm text-gray-400 mb-4">Format MP4, WebM, OGG didukung.</p>
            <label className="px-6 py-2 bg-rose-600 text-white rounded-lg cursor-pointer hover:bg-rose-700 font-semibold shadow-sm transition-colors">
              Cari Video
              <input type="file" accept="video/mp4,video/webm,video/ogg" className="hidden" onChange={handleUpload} />
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative rounded-xl overflow-hidden bg-black shadow-md">
              <video 
                ref={videoRef} 
                src={videoUrl} 
                controls={!exporting} 
                onLoadedMetadata={(e) => setOriginalDuration(e.target.duration)}
                className={`w-full aspect-video ${exporting ? 'opacity-50' : ''}`} 
              />
              {exporting && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-10">
                  <Loader2 size={48} className="text-rose-500 animate-spin mb-4" />
                  <p className="text-white font-bold text-xl mb-2">Merekam Video... {progress}%</p>
                  <p className="text-rose-200 text-sm text-center max-w-xs">Mohon jangan tutup atau pindah tab selama proses berlangsung.</p>
                  <div className="w-64 h-2 bg-gray-800 rounded-full mt-4 overflow-hidden">
                    <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 flex flex-col items-center relative">
              {/* Info Durasi */}
              {originalDuration > 0 && (
                <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-lg border border-gray-200 shadow-sm flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={12} /> Durasi Asli: <span className="font-mono font-bold text-gray-700">{formatTime(originalDuration)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-rose-600">
                    <FastForward size={12} /> Durasi Baru: <span className="font-mono font-bold">{formatTime(originalDuration / speed)}</span>
                  </div>
                </div>
              )}

              <label className="font-bold text-gray-800 mb-2 flex items-center justify-start w-full max-w-md">
                <span>Kecepatan Pemutaran:</span>
                <span className="ml-2 text-rose-600 bg-rose-50 px-2 py-0.5 rounded">{speed}x</span>
              </label>
              
              <input 
                type="range" 
                min="0.25" max="3" step="0.25" 
                value={speed} 
                onChange={handleSpeedChange}
                disabled={exporting}
                className="w-full max-w-md accent-rose-600 mb-5 mt-2"
              />
              <div className="flex flex-wrap gap-2 justify-center mb-2">
                {[0.5, 0.75, 1, 1.25, 1.5, 2].map(s => (
                  <button 
                    key={s} 
                    onClick={() => handleSpeedChange({ target: { value: s } })}
                    disabled={exporting}
                    className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 ${speed === s ? 'bg-rose-600 text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={handleExport} 
                disabled={exporting}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 transition-colors"
              >
                {exporting ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
                {exporting ? 'Sedang Memproses...' : 'Simpan / Download Video'}
              </button>
              <button 
                onClick={() => setVideoUrl(null)} 
                disabled={exporting}
                className="py-3 px-6 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-xl font-bold transition-colors disabled:opacity-50"
              >
                Ganti Video
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
