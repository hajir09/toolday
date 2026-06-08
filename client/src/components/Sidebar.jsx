import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  FileText, Image as ImageIcon, Video, Code, Calculator, Zap,
  ChevronDown, ChevronRight, Menu, X, Wrench
} from 'lucide-react';

const menuData = [
  {
    category: 'Dokumen & Teks',
    icon: FileText,
    color: 'from-blue-500 to-blue-600',
    textColor: 'text-blue-600',
    bgLight: 'bg-blue-50',
    bgActive: 'bg-blue-100 text-blue-700',
    dotColor: 'bg-blue-400',
    items: [
      { to: '/document/pdf-to-word', label: 'PDF ke Word' },
      { to: '/document/word-to-pdf', label: 'Word ke PDF' },
      { to: '/document/excel-to-pdf', label: 'Excel ke PDF' },
      { to: '/document/ppt-to-pdf', label: 'PPT ke PDF' },
      { to: '/document/txt-to-pdf', label: 'Text ke PDF' },
      { to: '/document/url-to-pdf', label: 'Web ke Dokumen' },
      { to: '/document/paraphrase', label: 'Parafrase Teks' },
      { to: '/document/spinner', label: 'Artikel Spinner' },
      { to: '/document/word-count', label: 'Penghitung Kata' },
      { to: '/document/case-convert', label: 'Case Converter' },
    ]
  },
  {
    category: 'Media & Grafis',
    icon: ImageIcon,
    color: 'from-purple-500 to-purple-600',
    textColor: 'text-purple-600',
    bgLight: 'bg-purple-50',
    bgActive: 'bg-purple-100 text-purple-700',
    dotColor: 'bg-purple-400',
    items: [
      { to: '/media/jpg-to-png', label: 'JPG ke PNG' },
      { to: '/media/png-to-jpg', label: 'PNG ke JPG' },
      { to: '/media/webp-to-jpg', label: 'WebP ke JPG' },
      { to: '/media/remove-bg', label: 'Hapus Background' },
      { to: '/media/color-picker', label: 'Pick Color' },
      { to: '/media/img-to-color', label: 'Image to Color' },
    ]
  },
  {
    category: 'Video & Audio',
    icon: Video,
    color: 'from-rose-500 to-rose-600',
    textColor: 'text-rose-600',
    bgLight: 'bg-rose-50',
    bgActive: 'bg-rose-100 text-rose-700',
    dotColor: 'bg-rose-400',
    items: [
      { to: '/media/dl-video', label: 'Download Video' },
      { to: '/media/dl-mass', label: 'Download Massal' },
      { to: '/media/dl-audio', label: 'Download Audio' },
      { to: '/media/cutter-vid', label: 'Video Cutter' },
      { to: '/media/cutter-aud', label: 'Audio Cutter' },
      { to: '/media/vid-to-aud', label: 'Video to Audio' },
      { to: '/media/aud-to-aud', label: 'Convert Audio' },
    ]
  },
  {
    category: 'Developer',
    icon: Code,
    color: 'from-emerald-500 to-emerald-600',
    textColor: 'text-emerald-600',
    bgLight: 'bg-emerald-50',
    bgActive: 'bg-emerald-100 text-emerald-700',
    dotColor: 'bg-emerald-400',
    items: [
      { to: '/dev/json-preview', label: 'JSON Preview' },
      { to: '/dev/base64-encode', label: 'Base64 Encode/Decode' },
      { to: '/dev/url-encode', label: 'URL Encode/Decode' },
      { to: '/dev/ip-check', label: 'Cek IP & Lokasi' },
      { to: '/dev/user-agent', label: 'Cek User Agent' },
    ]
  },
  {
    category: 'Kalkulator',
    icon: Calculator,
    color: 'from-amber-500 to-amber-600',
    textColor: 'text-amber-600',
    bgLight: 'bg-amber-50',
    bgActive: 'bg-amber-100 text-amber-700',
    dotColor: 'bg-amber-400',
    items: [
      { to: '/calc/scientific', label: 'Kalkulator Saintifik' },
      { to: '/calc/binary', label: 'Kalkulator Biner' },
      { to: '/calc/hex', label: 'Kalkulator Hex' },
      { to: '/calc/base-conv', label: 'Konverter Basis' },
    ]
  },
  {
    category: 'Generator',
    icon: Zap,
    color: 'from-cyan-500 to-cyan-600',
    textColor: 'text-cyan-600',
    bgLight: 'bg-cyan-50',
    bgActive: 'bg-cyan-100 text-cyan-700',
    dotColor: 'bg-cyan-400',
    items: [
      { to: '/gen/qr-text', label: 'QR Code Generator' },
      { to: '/gen/password', label: 'Password Generator' },
      { to: '/gen/random-num', label: 'Acak Angka' },
      { to: '/gen/team-maker', label: 'Buat Tim' },
      { to: '/gen/spinner', label: 'Roda Putar' },
    ]
  }
];

function CategoryGroup({ group }) {
  const location = useLocation();
  const hasActive = group.items.some(item => location.pathname === item.to);
  const [open, setOpen] = useState(hasActive);
  const Icon = group.icon;

  return (
    <div className="mb-1">
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group
          ${hasActive ? `${group.bgLight} ${group.textColor} font-semibold` : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
      >
        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center shrink-0 shadow-sm`}>
          <Icon size={14} className="text-white" />
        </div>
        <span className="text-[13px] flex-1 truncate">{group.category}</span>
        <ChevronDown size={14} className={`transition-transform duration-200 opacity-60 ${open ? 'rotate-0' : '-rotate-90'}`} />
      </button>
      
      {open && (
        <div className="ml-[18px] pl-4 border-l-2 border-gray-100 mt-1 space-y-0.5">
          {group.items.map(item => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`block px-3 py-[7px] text-[13px] rounded-lg transition-all duration-150 relative
                  ${isActive
                    ? `${group.bgActive} font-semibold shadow-sm`
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
              >
                {isActive && (
                  <span className={`absolute left-[-18px] top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full ${group.dotColor} shadow-sm`} />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-[260px] bg-white border-r border-gray-200/80 hidden md:flex flex-col h-full shrink-0">
      {/* Logo */}
      <Link to="/" className="block px-5 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-200">
            <Wrench size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent leading-tight">Toolday</h1>
            <p className="text-[10px] text-gray-400 font-medium tracking-wide">ALL-IN-ONE UTILITY</p>
          </div>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto scrollbar-thin">
        {menuData.map(group => (
          <CategoryGroup key={group.category} group={group} />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-100">
        <p className="text-[10px] text-gray-400 text-center">v3.0.0 • 37 Tools Available</p>
      </div>
    </aside>
  );
}
