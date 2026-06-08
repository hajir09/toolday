import { useState } from 'react';
import { Globe, Loader2 } from 'lucide-react';
import { API_URL } from '../../utils/api';
import ModalComingSoon from '../../components/ModalComingSoon';

export default function UrlToPdf() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [comingSoon, setComingSoon] = useState(false);
  const [msg, setMsg] = useState('');

  const handleConvert = async () => {
    if (!url.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/document-convert/url-to-pdf.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (data.status === 'unsupported') { setMsg(data.message); setComingSoon(true); }
    } catch { setMsg('Gagal terhubung ke server.'); setComingSoon(true); }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Web ke Dokumen</h1>
      <p className="text-gray-500 mb-6">Konversi halaman web menjadi file PDF.</p>
      <div className="bg-white p-6 rounded-2xl shadow border">
        <div className="flex items-center gap-3 border rounded-xl p-3 focus-within:ring-2 focus-within:ring-blue-400">
          <Globe size={20} className="text-gray-400" />
          <input type="url" placeholder="https://contoh.com" value={url} onChange={(e) => setUrl(e.target.value)} className="flex-1 outline-none text-gray-700" />
        </div>
        <button onClick={handleConvert} disabled={!url.trim() || loading} className="mt-4 w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
          {loading ? <><Loader2 size={20} className="animate-spin" /> Memproses...</> : 'Konversi ke PDF'}
        </button>
      </div>
      <ModalComingSoon isOpen={comingSoon} onClose={() => setComingSoon(false)} message={msg} />
    </div>
  );
}
