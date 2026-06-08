import { useState } from 'react';
import { Copy, Check, RefreshCw, Shield } from 'lucide-react';

const CHARS = {
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

export default function PasswordGen() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({ lowercase: true, uppercase: true, numbers: true, symbols: true });
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    let charset = '';
    if (options.lowercase) charset += CHARS.lowercase;
    if (options.uppercase) charset += CHARS.uppercase;
    if (options.numbers) charset += CHARS.numbers;
    if (options.symbols) charset += CHARS.symbols;
    if (!charset) { charset = CHARS.lowercase; }

    let pw = '';
    for (let i = 0; i < length; i++) {
      pw += charset[Math.floor(Math.random() * charset.length)];
    }
    setPassword(pw);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStrength = () => {
    if (length >= 20 && Object.values(options).filter(Boolean).length >= 3) return { label: 'Sangat Kuat', color: 'bg-green-500', width: '100%' };
    if (length >= 12 && Object.values(options).filter(Boolean).length >= 2) return { label: 'Kuat', color: 'bg-blue-500', width: '75%' };
    if (length >= 8) return { label: 'Sedang', color: 'bg-yellow-500', width: '50%' };
    return { label: 'Lemah', color: 'bg-red-500', width: '25%' };
  };

  const strength = getStrength();

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Pembuat Password Acak Kuat (Password Generator)</h1>
      <p className="text-gray-500 mb-6">Hasilkan kata sandi (password) acak yang sangat kuat, aman, dan sulit diretas untuk mengamankan berbagai akun online Anda.</p>

      <div className="bg-white p-6 rounded-2xl shadow border space-y-5">
        {password && (
          <div className="bg-gray-900 p-4 rounded-xl flex items-center justify-between gap-3">
            <p className="font-mono text-lg text-green-400 break-all flex-1">{password}</p>
            <button onClick={handleCopy} className="text-gray-400 hover:text-white shrink-0">
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>
        )}

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-600">Panjang: {length}</label>
            <span className={`text-xs font-bold px-2 py-1 rounded-full text-white ${strength.color}`}>{strength.label}</span>
          </div>
          <input type="range" min="4" max="64" value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full accent-tech-blue" />
          <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2">
            <div className={`h-1.5 rounded-full transition-all ${strength.color}`} style={{ width: strength.width }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {Object.entries({ lowercase: 'Huruf Kecil (a-z)', uppercase: 'Huruf Besar (A-Z)', numbers: 'Angka (0-9)', symbols: 'Simbol (!@#$)' }).map(([key, label]) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer bg-gray-50 p-3 rounded-xl hover:bg-gray-100">
              <input type="checkbox" checked={options[key]} onChange={(e) => setOptions({ ...options, [key]: e.target.checked })} className="accent-tech-blue w-4 h-4" />
              <span className="text-sm text-gray-700">{label}</span>
            </label>
          ))}
        </div>

        <button onClick={generate} className="w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2">
          <RefreshCw size={20} /> Generate Password
        </button>
      </div>
    </div>
  );
}
