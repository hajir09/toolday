import { useState } from 'react';
import { Download, Loader2, Plus, Trash2 } from 'lucide-react';
import { API_URL } from '../../utils/api';
import ModalComingSoon from '../../components/ModalComingSoon';

export default function DlMass() {
  const [urls, setUrls] = useState(['']);
  const [loading, setLoading] = useState(false);
  const [comingSoon, setComingSoon] = useState(false);
  const [msg, setMsg] = useState('');

  const addUrl = () => setUrls([...urls, '']);
  const removeUrl = (i) => setUrls(urls.filter((_, idx) => idx !== i));
  const updateUrl = (i, val) => { const u = [...urls]; u[i] = val; setUrls(u); };

  const handleDownload = async () => {
    const valid = urls.filter(u => u.trim());
    if (!valid.length) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/media-process/dl-mass.php`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ urls: valid }) });
      const data = await res.json();
      if (data.status === 'unsupported') { setMsg(data.message); setComingSoon(true); }
    } catch { setMsg('Gagal terhubung ke server.'); setComingSoon(true); }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Download Video (Massal)</h1>
      <p className="text-gray-500 mb-6">Unduh banyak video sekaligus dari berbagai URL.</p>
      <div className="bg-white p-6 rounded-2xl shadow border space-y-3">
        {urls.map((url, i) => (
          <div key={i} className="flex items-center gap-2">
            <input type="url" placeholder={`Link video #${i + 1}`} value={url} onChange={(e) => updateUrl(i, e.target.value)} className="flex-1 border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400" />
            {urls.length > 1 && <button onClick={() => removeUrl(i)} className="text-red-400 hover:text-red-600"><Trash2 size={18} /></button>}
          </div>
        ))}
        <button onClick={addUrl} className="text-sm text-tech-blue flex items-center gap-1 hover:underline"><Plus size={16} /> Tambah URL</button>
        <button onClick={handleDownload} disabled={loading} className="w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
          {loading ? <><Loader2 size={20} className="animate-spin" /> Memproses...</> : <><Download size={20} /> Download Semua</>}
        </button>
      </div>
      <ModalComingSoon isOpen={comingSoon} onClose={() => setComingSoon(false)} message={msg} />
    </div>
  );
}
