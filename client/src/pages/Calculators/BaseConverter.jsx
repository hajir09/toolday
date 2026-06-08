import { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

const bases = [
  { label: 'Biner (2)', value: 2 },
  { label: 'Oktal (8)', value: 8 },
  { label: 'Desimal (10)', value: 10 },
  { label: 'Heksadesimal (16)', value: 16 },
];

export default function BaseConverter() {
  const [input, setInput] = useState('');
  const [fromBase, setFromBase] = useState(10);
  const [results, setResults] = useState({});

  const handleConvert = (val, base) => {
    setInput(val);
    setFromBase(base);
    try {
      const decimal = parseInt(val, base);
      if (isNaN(decimal)) {
        setResults({});
        return;
      }
      setResults({
        2: decimal.toString(2),
        8: decimal.toString(8),
        10: decimal.toString(10),
        16: decimal.toString(16).toUpperCase(),
      });
    } catch {
      setResults({});
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Konverter Basis Angka (Base Converter)</h1>
      <p className="text-gray-500 mb-6">Ubah angka antar basis numerik dengan mudah: Desimal (10), Biner (2), Oktal (8), dan Hexadesimal (16).</p>

      <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600 mb-1 block">Basis Asal</label>
          <select value={fromBase} onChange={(e) => handleConvert(input, Number(e.target.value))} className="w-full p-3 border rounded-xl bg-white focus:ring-2 focus:ring-blue-400 outline-none">
            {bases.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-600 mb-1 block">Masukkan Angka</label>
          <input
            type="text"
            value={input}
            onChange={(e) => handleConvert(e.target.value, fromBase)}
            placeholder="Ketik angka..."
            className="w-full p-3 border rounded-xl font-mono text-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {Object.keys(results).length > 0 && (
          <div className="space-y-3 mt-4">
            <div className="flex items-center gap-2 text-tech-blue mb-2">
              <ArrowRightLeft size={18} />
              <span className="text-sm font-semibold">Hasil Konversi</span>
            </div>
            {bases.map(b => (
              <div key={b.value} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                <span className="text-sm text-gray-500 font-semibold">{b.label}</span>
                <span className="font-mono font-bold text-gray-800">{results[b.value] || '-'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
