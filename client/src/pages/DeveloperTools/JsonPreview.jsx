import { useState } from 'react';

export default function JsonPreview() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const formatJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError('');
    } catch (err) {
      setError('Invalid JSON format');
      setOutput('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">JSON Formatter & Validator Online</h1>
      <p className="text-gray-500 mb-6">Format, validasi, dan percantik (beautify) data JSON Anda agar mudah dibaca dan dianalisis.</p>
      <div className="flex-1 flex gap-4">
        <div className="flex-1 flex flex-col">
          <textarea
            className="flex-1 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tech-blue outline-none resize-none font-mono text-sm"
            placeholder="Paste raw JSON here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            onClick={formatJson}
            className="mt-4 bg-tech-blue text-white py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
          >
            Format JSON
          </button>
        </div>
        <div className="flex-1 flex flex-col relative">
          <textarea
            readOnly
            className={`flex-1 p-4 border rounded-lg outline-none resize-none font-mono text-sm ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'}`}
            value={error || output}
            placeholder="Formatted JSON will appear here..."
          />
        </div>
      </div>
    </div>
  );
}
