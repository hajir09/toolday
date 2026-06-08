import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function BinaryCalc() {
  const [bin1, setBin1] = useState('');
  const [bin2, setBin2] = useState('');
  const [operator, setOperator] = useState('+');
  const [result, setResult] = useState('');
  const [decimal, setDecimal] = useState('');
  const [copied, setCopied] = useState(false);

  const filterBinary = (val) => val.replace(/[^01]/g, '');

  const calculate = () => {
    if (!bin1 || !bin2) return;
    const a = parseInt(bin1, 2);
    const b = parseInt(bin2, 2);
    let res;
    switch (operator) {
      case '+': res = a + b; break;
      case '-': res = a - b; break;
      case '*': res = a * b; break;
      case '/': res = b === 0 ? NaN : Math.floor(a / b); break;
      default: res = 0;
    }
    if (isNaN(res)) {
      setResult('Error');
      setDecimal('');
    } else {
      setResult((res >>> 0).toString(2));
      setDecimal(res.toString(10));
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Kalkulator Biner (Operasi Bitwise)</h1>
      <p className="text-gray-500 mb-6">Lakukan operasi penjumlahan, pengurangan, AND, OR, XOR, dan bitwise shift pada angka biner (basis 2).</p>

      <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600 mb-1 block">Bilangan Biner 1</label>
          <input type="text" value={bin1} onChange={(e) => setBin1(filterBinary(e.target.value))} placeholder="contoh: 1010" className="w-full p-3 border rounded-xl font-mono text-lg focus:ring-2 focus:ring-blue-400 outline-none" />
        </div>

        <div className="flex gap-2 justify-center">
          {['+', '-', '*', '/'].map(op => (
            <button key={op} onClick={() => setOperator(op)} className={`w-12 h-12 rounded-xl text-xl font-bold transition-colors ${operator === op ? 'bg-tech-blue text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{op}</button>
          ))}
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-600 mb-1 block">Bilangan Biner 2</label>
          <input type="text" value={bin2} onChange={(e) => setBin2(filterBinary(e.target.value))} placeholder="contoh: 0110" className="w-full p-3 border rounded-xl font-mono text-lg focus:ring-2 focus:ring-blue-400 outline-none" />
        </div>

        <button onClick={calculate} disabled={!bin1 || !bin2} className="w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50">Hitung</button>

        {result && (
          <div className="bg-gray-50 p-4 rounded-xl text-center space-y-2">
            <p className="text-xs text-gray-400 uppercase font-semibold">Hasil Biner</p>
            <p className="text-3xl font-bold font-mono text-tech-blue">{result}</p>
            {decimal && <p className="text-sm text-gray-500">Desimal: <span className="font-semibold">{decimal}</span></p>}
          </div>
        )}
      </div>
    </div>
  );
}
