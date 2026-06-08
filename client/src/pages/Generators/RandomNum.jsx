import { useState } from 'react';

export default function RandomNum() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [result, setResult] = useState(null);

  const generate = () => {
    const minNum = Math.ceil(Number(min));
    const maxNum = Math.floor(Number(max));
    if (minNum > maxNum) {
      alert("Min value cannot be greater than max value!");
      return;
    }
    const rand = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    setResult(rand);
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Generator Angka Acak (Random Number Picker)</h1>
      <p className="text-gray-500 mb-6">Acak dan pilih nomor acak dalam rentang nilai tertentu. Sangat berguna untuk undian, giveaway, atau game.</p>
      <div className="bg-white p-6 rounded-lg shadow border">
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Min</label>
            <input 
              type="number" 
              value={min} 
              onChange={(e) => setMin(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Max</label>
            <input 
              type="number" 
              value={max} 
              onChange={(e) => setMax(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
          </div>
        </div>
        
        <div className="text-center py-8 bg-gray-50 rounded-lg mb-6 border">
          <span className="text-6xl font-bold text-tech-blue">
            {result !== null ? result : '-'}
          </span>
        </div>

        <button 
          onClick={generate}
          className="w-full bg-tech-blue text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors"
        >
          Generate
        </button>
      </div>
    </div>
  );
}
