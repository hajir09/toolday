import { useState, useRef } from 'react';
import { Mic, StopCircle, Download, Play } from 'lucide-react';

export default function VoiceRecorder() {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      
      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
        chunksRef.current = [];
        stream.getTracks().forEach(track => track.stop());
        setRecording(false);
      };
      
      mediaRecorderRef.current.start();
      setRecording(true);
      setAudioUrl(null);
    } catch (err) {
      console.error(err);
      alert("Gagal mengakses mikrofon.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
    }
  };

  const downloadAudio = () => {
    if (audioUrl) {
      const a = document.createElement('a');
      a.href = audioUrl;
      a.download = `voice-record-${Date.now()}.webm`;
      a.click();
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-in text-center">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Perekam Suara (Voice Recorder) Web</h1>
      <p className="text-gray-500 mb-6">Rekam suara dan audio dari mikrofon secara langsung via browser web lalu simpan ke MP3/WebM dengan cepat.</p>
      
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-col items-center">
        {!recording && !audioUrl && (
          <button onClick={startRecording} className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-full flex items-center gap-2 shadow-md font-bold">
            <Mic size={20} /> Mulai Rekam Suara
          </button>
        )}
        
        {recording && (
          <div className="flex flex-col items-center gap-6">
            <div className="relative flex justify-center items-center w-24 h-24">
              <div className="absolute inset-0 bg-rose-200 rounded-full animate-ping opacity-75"></div>
              <div className="relative bg-rose-600 w-16 h-16 rounded-full flex justify-center items-center text-white shadow-lg">
                <Mic size={32} />
              </div>
            </div>
            <p className="text-rose-600 font-semibold animate-pulse">Sedang merekam...</p>
            <button onClick={stopRecording} className="px-6 py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-full flex items-center gap-2 font-semibold">
              <StopCircle size={18} /> Berhenti
            </button>
          </div>
        )}
        
        {audioUrl && !recording && (
          <div className="flex flex-col items-center gap-6 w-full">
            <div className="w-16 h-16 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center mb-2">
               <Mic size={32} />
            </div>
            <audio src={audioUrl} controls className="w-full" />
            <div className="flex gap-3">
              <button onClick={downloadAudio} className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center gap-2 font-semibold shadow-sm">
                <Download size={18} /> Simpan Audio
              </button>
              <button onClick={startRecording} className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center gap-2 font-semibold shadow-sm border border-gray-200">
                <Play size={18} /> Rekam Ulang
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
