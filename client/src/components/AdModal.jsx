import React, { useEffect, useState } from 'react';
import { Loader2, X, CheckCircle } from 'lucide-react';
import AdBanner from './AdBanner';

export default function AdModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [callback, setCallback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const handleShow = (e) => {
      const onComplete = e.detail?.onComplete;
      setCallback(() => onComplete);
      setIsOpen(true);
      setProgress(0);
      setIsFinished(false);
    };

    window.addEventListener('showAdModal', handleShow);
    return () => window.removeEventListener('showAdModal', handleShow);
  }, []);

  useEffect(() => {
    if (isOpen && !isFinished) {
      const duration = 3000; 
      const interval = 50;
      const step = (100 / (duration / interval));
      
      const timer = setInterval(() => {
        setProgress(prev => {
          const next = prev + step;
          return next >= 100 ? 100 : next;
        });
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isOpen, isFinished]);

  // Watch progress separately to trigger completion safely
  useEffect(() => {
    if (progress >= 100 && !isFinished) {
      setIsFinished(true);
      setTimeout(() => {
        if (callback) callback();
      }, 300);
    }
  }, [progress, isFinished, callback]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/90 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden flex flex-col scale-in-center relative">
        {/* Close Button (only visible when finished) */}
        {isFinished && (
          <button 
            onClick={() => setIsOpen(false)} 
            className="absolute top-3 right-3 z-10 bg-black/20 hover:bg-black/40 text-white rounded-full p-1.5 transition-colors cursor-pointer"
            title="Tutup"
          >
            <X size={16} />
          </button>
        )}

        {/* Header */}
        <div className={`p-4 text-white text-center relative shadow-md transition-colors duration-500 ${isFinished ? 'bg-gradient-to-r from-emerald-500 to-green-600' : 'bg-gradient-to-r from-blue-600 to-indigo-600'}`}>
          <h3 className="font-bold text-lg flex items-center justify-center gap-2">
            {isFinished ? (
              <><CheckCircle size={20} /> Permintaan Selesai!</>
            ) : (
              <><Loader2 size={20} className="animate-spin" /> Memproses Permintaan...</>
            )}
          </h3>
          <p className="text-white/80 text-[11px] mt-1 font-medium">
            {isFinished ? 'File Anda sudah berhasil diproses/diunduh.' : 'Harap tunggu sebentar, sistem sedang bekerja.'}
          </p>
        </div>

        {/* Ad Space */}
        <div className="p-6 flex-1 flex flex-col items-center justify-center bg-gray-50 border-b border-gray-100 relative">
          <AdBanner type="rectangle" />
          <div className="absolute bottom-2 right-3">
            <span className="text-[9px] bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded uppercase tracking-wide">Ad</span>
          </div>
        </div>

        {/* Progress */}
        <div className="p-6 bg-white">
          <div className="flex justify-between text-xs font-bold text-gray-600 mb-2">
            <span>{isFinished ? 'Proses Selesai' : 'Progress Unduhan'}</span>
            <span className={isFinished ? 'text-emerald-600' : ''}>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden shadow-inner">
            <div 
              className={`${isFinished ? 'bg-emerald-500' : 'bg-blue-500'} h-full rounded-full transition-all duration-[50ms] ease-linear relative overflow-hidden`}
              style={{ width: `${progress}%` }}
            >
              {!isFinished && <div className="absolute inset-0 bg-white/20 animate-pulse w-full"></div>}
            </div>
          </div>
          <p className="text-center text-[11px] text-gray-400 mt-4 leading-tight">
            {isFinished ? 'Anda dapat menutup jendela ini (Klik tombol X di pojok kanan atas).' : 'File/Dokumen Anda akan otomatis terbuka atau terunduh setelah proses selesai.'}
          </p>
        </div>
      </div>
    </div>
  );
}
