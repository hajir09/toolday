import { useState, useEffect } from 'react';
import { Monitor, Copy, Check, Loader2 } from 'lucide-react';
import { API_URL } from '../../utils/api';

export default function UserAgent() {
  const [ua, setUa] = useState('');
  const [parsed, setParsed] = useState({});
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try server first, fallback to client
    const fetchUa = async () => {
      try {
        const res = await fetch(`${API_URL}/network/user-agent.php`);
        const data = await res.json();
        setUa(data.user_agent || navigator.userAgent);
      } catch {
        setUa(navigator.userAgent);
      }
      setLoading(false);
    };
    fetchUa();
  }, []);

  useEffect(() => {
    if (!ua) return;
    // Simple UA parsing
    const info = {};
    if (ua.includes('Chrome')) info.Browser = 'Google Chrome';
    else if (ua.includes('Firefox')) info.Browser = 'Mozilla Firefox';
    else if (ua.includes('Safari')) info.Browser = 'Apple Safari';
    else if (ua.includes('Edge')) info.Browser = 'Microsoft Edge';
    else info.Browser = 'Unknown';

    if (ua.includes('Windows')) info.OS = 'Windows';
    else if (ua.includes('Mac')) info.OS = 'macOS';
    else if (ua.includes('Linux')) info.OS = 'Linux';
    else if (ua.includes('Android')) info.OS = 'Android';
    else if (ua.includes('iPhone') || ua.includes('iPad')) info.OS = 'iOS';
    else info.OS = 'Unknown';

    if (ua.includes('Mobile')) info.Device = 'Mobile';
    else info.Device = 'Desktop';

    setParsed(info);
  }, [ua]);

  const handleCopy = () => {
    navigator.clipboard.writeText(ua);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Cek User Agent Browser</h1>
      <p className="text-gray-500 mb-6">Lihat data lengkap User-Agent, versi browser, OS, dan informasi device Anda yang terekam oleh web.</p>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-tech-blue" /></div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
          <div className="bg-gray-50 p-4 rounded-xl">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-gray-400 uppercase">User Agent String</span>
              <button onClick={handleCopy} className="text-sm text-tech-blue flex items-center gap-1 hover:underline">
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Tersalin!' : 'Salin'}
              </button>
            </div>
            <p className="text-sm font-mono text-gray-700 break-all">{ua}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {Object.entries(parsed).map(([key, value]) => (
              <div key={key} className="text-center p-4 bg-gradient-to-b from-blue-50 to-white rounded-xl border">
                <Monitor size={20} className="mx-auto text-tech-blue mb-2" />
                <p className="text-xs text-gray-400 font-semibold uppercase">{key}</p>
                <p className="text-sm text-gray-800 font-bold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
