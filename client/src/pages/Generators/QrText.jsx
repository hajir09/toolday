import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Wifi } from 'lucide-react';

const modes = [
  { id: 'text', label: 'Teks / URL' },
  { id: 'wifi', label: 'WiFi' },
];

export default function QrText() {
  const [mode, setMode] = useState('text');
  const [text, setText] = useState('');
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [encryption, setEncryption] = useState('WPA');
  const qrRef = useRef(null);

  const getQrValue = () => {
    if (mode === 'wifi') {
      return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
    }
    return text;
  };

  const downloadQr = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const qrValue = getQrValue();

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">QR Code Generator</h1>
      <p className="text-gray-500 mb-6">Buat QR Code untuk Teks, URL, atau koneksi WiFi.</p>

      <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
        <div className="flex gap-2">
          {modes.map(m => (
            <button key={m.id} onClick={() => setMode(m.id)} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${mode === m.id ? 'bg-tech-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{m.label}</button>
          ))}
        </div>

        {mode === 'text' ? (
          <textarea
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none resize-none min-h-[100px]"
            placeholder="Masukkan teks atau URL..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <div className="space-y-3">
            <input type="text" placeholder="Nama WiFi (SSID)" value={ssid} onChange={(e) => setSsid(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />
            <input type="text" placeholder="Password WiFi" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />
            <select value={encryption} onChange={(e) => setEncryption(e.target.value)} className="w-full p-3 border rounded-xl bg-white focus:ring-2 focus:ring-blue-400 outline-none">
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">Tanpa Password</option>
            </select>
          </div>
        )}

        {qrValue && (
          <div className="flex flex-col items-center py-6" ref={qrRef}>
            <QRCodeCanvas value={qrValue} size={220} level="H" includeMargin />
            <button onClick={downloadQr} className="mt-4 bg-tech-blue text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-800 transition-colors flex items-center gap-2">
              <Download size={18} /> Download QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
