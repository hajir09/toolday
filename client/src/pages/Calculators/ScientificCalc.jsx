import { useState } from 'react';
import * as math from 'mathjs';

export default function ScientificCalc() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const calculate = () => {
    try {
      const res = math.evaluate(expression);
      setResult(res.toString());
    } catch (e) {
      setResult('Error');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Kalkulator Ilmiah (Scientific Calculator) Online</h1>
      <p className="text-gray-500 mb-6">Kalkulator ilmiah gratis dengan fungsi matematika lanjutan seperti sin, cos, tan, logaritma, akar, dan pangkat.</p>
      <div className="bg-navy-900 p-6 rounded-2xl shadow-xl">
        <div className="bg-white p-4 rounded-xl mb-4 text-right">
          <div className="text-gray-500 text-sm h-5">{expression}</div>
          <div className="text-3xl font-bold text-gray-800 h-10">{result || '0'}</div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','+'].map(btn => (
            <button 
              key={btn}
              onClick={() => setExpression(prev => prev + btn)}
              className="bg-gray-700 text-white p-4 rounded-lg font-bold text-xl hover:bg-gray-600 transition-colors"
            >
              {btn}
            </button>
          ))}
          <button 
            onClick={calculate}
            className="bg-tech-blue text-white p-4 rounded-lg font-bold text-xl hover:bg-blue-600 transition-colors"
          >
            =
          </button>
          <button 
            onClick={() => {setExpression(''); setResult('');}}
            className="col-span-4 bg-red-500 text-white p-3 rounded-lg font-bold mt-2 hover:bg-red-600 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
