import { useState } from 'react';

export default function HexCalc() {
  const [hex1, setHex1] = useState('');
  const [hex2, setHex2] = useState('');
  const [operator, setOperator] = useState('+');
  const [result, setResult] = useState('');
  const [decimal, setDecimal] = useState('');

  const filterHex = (val) => val.replace(/[^0-9a-fA-F]/g, '').toUpperCase();

  const calculate = () => {
    if (!hex1 || !hex2) return;
    const a = parseInt(hex1, 16);
    const b = parseInt(hex2, 16);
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
      setResult(res.toString(16).toUpperCase());
      setDecimal(res.toString(10));
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Kalkulator Hexadesimal</h1>
      <p className="text-gray-500 mb-6">Kalkulator khusus untuk menghitung operasi aritmatika pada angka berformat Hexadesimal (basis 16).</p>

      <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600 mb-1 block">Hex 1</label>
          <input type="text" value={hex1} onChange={(e) => setHex1(filterHex(e.target.value))} placeholder="contoh: 1A3F" className="w-full p-3 border rounded-xl font-mono text-lg focus:ring-2 focus:ring-blue-400 outline-none" />
        </div>

        <div className="flex gap-2 justify-center">
          {['+', '-', '*', '/'].map(op => (
            <button key={op} onClick={() => setOperator(op)} className={`w-12 h-12 rounded-xl text-xl font-bold transition-colors ${operator === op ? 'bg-tech-blue text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{op}</button>
          ))}
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-600 mb-1 block">Hex 2</label>
          <input type="text" value={hex2} onChange={(e) => setHex2(filterHex(e.target.value))} placeholder="contoh: FF0A" className="w-full p-3 border rounded-xl font-mono text-lg focus:ring-2 focus:ring-blue-400 outline-none" />
        </div>

        <button onClick={calculate} disabled={!hex1 || !hex2} className="w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50">Hitung</button>

        {result && (
          <div className="bg-gray-50 p-4 rounded-xl text-center space-y-2">
            <p className="text-xs text-gray-400 uppercase font-semibold">Hasil Hex</p>
            <p className="text-3xl font-bold font-mono text-tech-blue">0x{result}</p>
            {decimal && <p className="text-sm text-gray-500">Desimal: <span className="font-semibold">{decimal}</span></p>}
          </div>
        )}
      </div>
    </div>
  );
}
