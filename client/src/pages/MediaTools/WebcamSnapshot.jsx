import { useState, useRef, useCallback } from 'react';
import { Camera, Video, Download, RefreshCw } from 'lucide-react';

export default function WebcamSnapshot() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [image, setImage] = useState(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      alert("Gagal mengakses kamera. Pastikan Anda telah memberikan izin.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const takeSnapshot = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      setImage(canvas.toDataURL('image/png'));
    }
  }, []);

  const downloadImage = () => {
    if (image) {
      const a = document.createElement('a');
      a.href = image;
      a.download = `snapshot-${Date.now()}.png`;
      a.click();
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Kamera Web (Webcam Snapshot) Online</h1>
      <p className="text-gray-500 mb-6">Ambil foto menggunakan webcam dari browser web Anda secara instan dan aman. Tidak ada data yang dikirim ke server.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Camera View */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center">
          <div className="w-full aspect-video bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center relative mb-4">
            {!stream && <Video size={48} className="text-gray-300" />}
            <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${stream ? 'block' : 'hidden'}`} />
          </div>
          {stream ? (
            <div className="flex gap-2">
              <button onClick={takeSnapshot} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center gap-2 shadow-sm font-semibold text-sm">
                <Camera size={16} /> Ambil Foto
              </button>
              <button onClick={stopCamera} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-semibold">Tutup</button>
            </div>
          ) : (
            <button onClick={startCamera} className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center gap-2 shadow-sm font-semibold text-sm">
              <Video size={16} /> Buka Kamera
            </button>
          )}
        </div>

        {/* Result View */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center">
          <div className="w-full aspect-video bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center mb-4 overflow-hidden relative">
            {image ? (
              <img src={image} alt="Snapshot" className="w-full h-full object-contain" />
            ) : (
              <p className="text-sm text-gray-400">Hasil foto akan muncul di sini</p>
            )}
          </div>
          {image && (
            <div className="flex gap-2">
              <button onClick={downloadImage} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center gap-2 shadow-sm font-semibold text-sm">
                <Download size={16} /> Download PNG
              </button>
              <button onClick={() => setImage(null)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg flex items-center gap-2 font-semibold text-sm">
                <RefreshCw size={16} /> Ulang
              </button>
            </div>
          )}
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
