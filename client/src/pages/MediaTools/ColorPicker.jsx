import { useState } from 'react';

export default function ColorPicker() {
  const [color, setColor] = useState('#0F52BA');

  return (
    <div className="max-w-xl mx-auto text-center">
      <h1 className="text-2xl font-bold mb-4">Color Picker</h1>
      <div className="bg-white p-8 rounded-lg shadow border">
        <div 
          className="w-full h-48 rounded-lg mb-6 shadow-inner"
          style={{ backgroundColor: color }}
        ></div>
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)}
          className="w-full h-12 cursor-pointer border-0 rounded-md"
        />
        <div className="mt-4 p-3 bg-gray-100 rounded text-xl font-mono">
          {color.toUpperCase()}
        </div>
      </div>
    </div>
  );
}
