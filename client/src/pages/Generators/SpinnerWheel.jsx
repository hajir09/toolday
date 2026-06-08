import { useState, useRef } from 'react';
import { Plus, Trash2, RotateCw } from 'lucide-react';

const COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#E7E9ED', '#7BC043', '#F44336', '#3F51B5'];

export default function SpinnerWheel() {
  const [items, setItems] = useState(['Pilihan 1', 'Pilihan 2', 'Pilihan 3', 'Pilihan 4']);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState('');
  const wheelRef = useRef(null);

  const addItem = () => setItems([...items, `Pilihan ${items.length + 1}`]);
  const removeItem = (i) => items.length > 2 && setItems(items.filter((_, idx) => idx !== i));
  const updateItem = (i, val) => { const n = [...items]; n[i] = val; setItems(n); };

  const spin = () => {
    if (spinning || items.length < 2) return;
    setSpinning(true);
    setWinner('');
    const extraSpins = 5 * 360;
    const randomAngle = Math.floor(Math.random() * 360);
    const totalRotation = rotation + extraSpins + randomAngle;
    setRotation(totalRotation);

    setTimeout(() => {
      const normalizedAngle = (360 - (totalRotation % 360)) % 360;
      const sliceAngle = 360 / items.length;
      const winnerIndex = Math.floor(normalizedAngle / sliceAngle);
      setWinner(items[winnerIndex] || items[0]);
      setSpinning(false);
    }, 4000);
  };

  const sliceAngle = 360 / items.length;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Spinner / Roda Putar</h1>
      <p className="text-gray-500 mb-6">Putar roda untuk memilih secara acak dari pilihan yang tersedia.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Wheel */}
        <div className="flex flex-col items-center">
          <div className="relative">
            {/* Arrow indicator */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-red-500" />
            <svg
              ref={wheelRef}
              width="280"
              height="280"
              viewBox="0 0 280 280"
              className="transition-transform duration-[4000ms] ease-out"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {items.map((item, i) => {
                const startAngle = i * sliceAngle;
                const endAngle = (i + 1) * sliceAngle;
                const startRad = (startAngle - 90) * Math.PI / 180;
                const endRad = (endAngle - 90) * Math.PI / 180;
                const x1 = 140 + 130 * Math.cos(startRad);
                const y1 = 140 + 130 * Math.sin(startRad);
                const x2 = 140 + 130 * Math.cos(endRad);
                const y2 = 140 + 130 * Math.sin(endRad);
                const largeArc = sliceAngle > 180 ? 1 : 0;
                const midRad = ((startAngle + endAngle) / 2 - 90) * Math.PI / 180;
                const textX = 140 + 80 * Math.cos(midRad);
                const textY = 140 + 80 * Math.sin(midRad);
                const textRotation = (startAngle + endAngle) / 2;

                return (
                  <g key={i}>
                    <path
                      d={`M 140 140 L ${x1} ${y1} A 130 130 0 ${largeArc} 1 ${x2} ${y2} Z`}
                      fill={COLORS[i % COLORS.length]}
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={textX}
                      y={textY}
                      fill="white"
                      fontSize="11"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                    >
                      {item.length > 10 ? item.slice(0, 10) + '...' : item}
                    </text>
                  </g>
                );
              })}
              <circle cx="140" cy="140" r="18" fill="white" stroke="#ddd" strokeWidth="2" />
            </svg>
          </div>

          <button onClick={spin} disabled={spinning || items.length < 2} className="mt-4 bg-tech-blue text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 flex items-center gap-2">
            <RotateCw size={20} className={spinning ? 'animate-spin' : ''} /> {spinning ? 'Memutar...' : 'PUTAR!'}
          </button>

          {winner && (
            <div className="mt-4 bg-green-50 border border-green-200 p-4 rounded-xl text-center w-full">
              <p className="text-sm text-green-600 font-semibold">🎉 Pemenang:</p>
              <p className="text-xl font-bold text-green-800">{winner}</p>
            </div>
          )}
        </div>

        {/* Items list */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-gray-600">Daftar Pilihan</label>
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              <input type="text" value={item} onChange={(e) => updateItem(i, e.target.value)} className="flex-1 p-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-400 outline-none" />
              {items.length > 2 && <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>}
            </div>
          ))}
          <button onClick={addItem} className="text-sm text-tech-blue flex items-center gap-1 hover:underline"><Plus size={16} /> Tambah Pilihan</button>
        </div>
      </div>
    </div>
  );
}
