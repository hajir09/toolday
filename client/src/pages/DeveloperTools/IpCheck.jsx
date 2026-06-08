import { useState, useEffect } from 'react';
import { Globe, MapPin, Loader2, Copy, Check } from 'lucide-react';
import { API_URL } from '../../utils/api';

export default function IpCheck() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchIp = async () => {
      try {
        const res = await fetch(`${API_URL}/network/get-ip.php`);
        const json = await res.json();
        setData(json);
      } catch {
        // Fallback to public API
        try {
          const res = await fetch('https://ipapi.co/json/');
          const json = await res.json();
          setData({
            ip: json.ip,
            country: json.country_name,
            city: json.city,
            region: json.region,
            isp: json.org,
            timezone: json.timezone,
          });
        } catch {
          setData({ ip: 'Tidak dapat mendeteksi', error: true });
        }
      }
      setLoading(false);
    };
    fetchIp();
  }, []);

  const copyIp = () => {
    if (data?.ip) {
      navigator.clipboard.writeText(data.ip);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Cek IP Address Saya (My IP Lookup)</h1>
      <p className="text-gray-500 mb-6">Ketahui Alamat IP publik Anda, lokasi ISP, negara, dan detail koneksi jaringan internet Anda saat ini.</p>

      {loading ? (
        <div className="flex justify-center items-center py-20"><Loader2 size={32} className="animate-spin text-tech-blue" /></div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
          <div className="text-center py-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
            <Globe size={32} className="mx-auto text-tech-blue mb-2" />
            <p className="text-3xl font-bold text-tech-blue">{data?.ip}</p>
            <button onClick={copyIp} className="mt-2 text-sm text-gray-500 flex items-center gap-1 mx-auto hover:text-tech-blue">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Tersalin!' : 'Salin IP'}
            </button>
          </div>

          {!data?.error && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Negara', value: data?.country },
                { label: 'Kota', value: data?.city },
                { label: 'Region', value: data?.region },
                { label: 'ISP', value: data?.isp },
                { label: 'Timezone', value: data?.timezone },
              ].filter(i => i.value).map((item, i) => (
                <div key={i} className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-400 font-semibold uppercase">{item.label}</p>
                  <p className="text-sm text-gray-700 font-medium">{item.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
