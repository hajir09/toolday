import { AlertTriangle, X } from 'lucide-react';

export default function ModalComingSoon({ isOpen, onClose, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-0 w-full max-w-md overflow-hidden animate-in" onClick={e => e.stopPropagation()}>
        {/* Header strip */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <AlertTriangle size={18} />
            </div>
            <h3 className="font-bold text-base">Pemberitahuan Sistem</h3>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/10 p-1">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-amber-50 rounded-full flex items-center justify-center">
            <AlertTriangle size={28} className="text-amber-500" />
          </div>
          <p className="text-center text-gray-600 text-sm leading-relaxed">
            {message || "Pemrosesan backend untuk modul ini menggunakan PHP murni sedang dalam perancangan. Silakan nantikan pembaruannya!"}
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md shadow-blue-200 active:scale-[0.98]"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
}
