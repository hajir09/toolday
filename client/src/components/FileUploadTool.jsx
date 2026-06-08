import { useState, useRef } from 'react';
import { Upload, Download, Loader2 } from 'lucide-react';
import { API_URL } from '../utils/api';
import ModalComingSoon from './ModalComingSoon';

export default function FileUploadTool({ title, description, acceptFormats, apiEndpoint, maxSizeMB = 10 }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [comingSoon, setComingSoon] = useState(false);
  const [comingSoonMsg, setComingSoonMsg] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) validateAndSet(droppedFile);
  };

  const validateAndSet = (f) => {
    setError('');
    const ext = f.name.split('.').pop().toLowerCase();
    const allowed = acceptFormats.map(x => x.replace('.', '').toLowerCase());
    if (!allowed.includes(ext)) {
      setError(`Format tidak didukung. Gunakan: ${acceptFormats.join(', ')}`);
      return;
    }
    if (f.size > maxSizeMB * 1024 * 1024) {
      setError(`Ukuran file melebihi batas ${maxSizeMB}MB.`);
      return;
    }
    setFile(f);
  };

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`${API_URL}${apiEndpoint}`, {
        method: 'POST',
        body: formData,
      });
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await res.json();
        if (data.status === 'unsupported') {
          setComingSoonMsg(data.message);
          setComingSoon(true);
        } else if (data.status === 'error') {
          setError(data.message);
        }
      } else {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `converted_${file.name.split('.')[0]}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      setError('Gagal terhubung ke server backend.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">{title}</h1>
      <p className="text-gray-500 mb-6">{description}</p>
      <div
        className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" className="hidden" accept={acceptFormats.join(',')} onChange={(e) => e.target.files[0] && validateAndSet(e.target.files[0])} />
        <Upload size={48} className="mx-auto text-gray-400 mb-4" />
        {file ? (
          <p className="text-lg font-semibold text-tech-blue">{file.name} <span className="text-sm text-gray-400">({(file.size / 1024).toFixed(1)} KB)</span></p>
        ) : (
          <>
            <p className="text-lg font-semibold text-gray-600">Drag & Drop file di sini</p>
            <p className="text-sm text-gray-400 mt-1">atau klik untuk memilih file ({acceptFormats.join(', ')})</p>
          </>
        )}
      </div>
      {error && <p className="mt-4 text-red-500 text-sm text-center">{error}</p>}
      <button onClick={handleSubmit} disabled={!file || loading} className="mt-6 w-full bg-tech-blue text-white py-3 rounded-xl font-semibold text-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
        {loading ? <><Loader2 size={20} className="animate-spin" /> Memproses...</> : <><Download size={20} /> Konversi & Unduh</>}
      </button>
      <ModalComingSoon isOpen={comingSoon} onClose={() => setComingSoon(false)} message={comingSoonMsg} />
    </div>
  );
}
