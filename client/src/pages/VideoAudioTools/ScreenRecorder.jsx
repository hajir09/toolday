import { useState, useRef } from 'react';
import { Monitor, StopCircle, Download, Play } from 'lucide-react';

export default function ScreenRecorder() {
  const [recording, setRecording] = useState(false);
  const [videoUrl, setVideoUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
      
      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setVideoUrl(URL.createObjectURL(blob));
        chunksRef.current = [];
        stream.getTracks().forEach(track => track.stop());
        setRecording(false);
      };
      
      mediaRecorderRef.current.start();
      setRecording(true);
      setVideoUrl(null);
    } catch (err) {
      console.error(err);
      alert("Gagal memulai perekaman layar.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
    }
  };

  const downloadVideo = () => {
    if (videoUrl) {
      const a = document.createElement('a');
      a.href = videoUrl;
      a.download = `screen-record-${Date.now()}.webm`;
      a.click();
    }
  };

  return (
    <div className="max-w-3xl mx-auto animate-in text-center">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Perekam Layar (Screen Recorder) Tanpa Watermark</h1>
      <p className="text-gray-500 mb-6">Rekam aktivitas layar komputer atau tab browser Anda menjadi video gratis (WebM), tanpa batas waktu rekam, dan bebas watermark. Sangat aman, proses 100% berjalan di browser Anda.</p>
      
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm mb-6">
        {!recording && !videoUrl && (
          <button onClick={startRecording} className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl flex items-center gap-2 shadow-md mx-auto font-bold">
            <Monitor size={20} /> Mulai Rekam Layar
          </button>
        )}
        
        {recording && (
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center animate-pulse">
              <div className="w-8 h-8 bg-rose-600 rounded-full" />
            </div>
            <p className="text-rose-600 font-semibold">Sedang merekam layar...</p>
            <button onClick={stopRecording} className="px-6 py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-lg flex items-center gap-2 font-semibold">
              <StopCircle size={18} /> Berhenti
            </button>
          </div>
        )}
        
        {videoUrl && !recording && (
          <div className="flex flex-col items-center gap-4">
            <video src={videoUrl} controls className="w-full max-w-2xl bg-black rounded-xl aspect-video" />
            <div className="flex gap-3">
              <button onClick={downloadVideo} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center gap-2 font-semibold shadow-sm">
                <Download size={18} /> Simpan Video
              </button>
              <button onClick={startRecording} className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg flex items-center gap-2 font-semibold shadow-sm">
                <Play size={18} /> Rekam Baru
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
