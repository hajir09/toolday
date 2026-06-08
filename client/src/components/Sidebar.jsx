import { Link, useLocation, useParams } from 'react-router-dom';
import { useState } from 'react';
import {
  FileText, Image as ImageIcon, Video, Code, Calculator, Zap,
  ChevronDown, ChevronRight, Menu, X,
  // Sub-icons
  RefreshCw, Shuffle, Edit3, Type, FileCode, AlignJustify, Link2,
  Image, Layers, Palette, Droplet, Camera,
  Monitor, Mic, Volume2, FastForward, Activity, Radio,
  FileJson, Lock, Globe, Smartphone,
  Binary, Hash, ArrowRightLeft,
  QrCode, Key, ListOrdered, Users, RotateCw
} from 'lucide-react';
import logoImg from '../assets/img/logo-toolday.png';

export const menuData = [
  {
    category: 'Dokumen & Teks',
    icon: FileText,
    color: 'from-blue-500 to-blue-600',
    textColor: 'text-blue-600',
    bgLight: 'bg-blue-50',
    bgActive: 'bg-blue-100 text-blue-700',
    dotColor: 'bg-blue-400',
    items: [
      { to: '/document/text-to-doc', label: 'Teks ke Dokumen', icon: FileText },
      { to: '/document/paraphrase', label: 'Parafrase Teks', icon: RefreshCw },
      { to: '/document/spinner', label: 'Artikel Spinner', icon: Shuffle },
      { to: '/document/word-count', label: 'Penghitung Kata', icon: Edit3 },
      { to: '/document/case-convert', label: 'Case Converter', icon: Type },
      { to: '/document/markdown-html', label: 'Markdown ke HTML', icon: FileCode },
      { to: '/document/html-markdown', label: 'HTML ke Markdown', icon: FileText },
      { to: '/document/text-reverse', label: 'Pembalik Teks', icon: RefreshCw },
      { to: '/document/remove-line-breaks', label: 'Hapus Line Breaks', icon: AlignJustify },
      { to: '/document/text-to-slug', label: 'Text to Slug', icon: Link2 },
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
      { to: '/media/jpg-to-png', label: 'JPG ke PNG', icon: Image },
      { to: '/media/png-to-jpg', label: 'PNG ke JPG', icon: Image },
      { to: '/media/webp-to-jpg', label: 'WebP ke JPG', icon: Layers },
      { to: '/media/color-picker', label: 'Pick Color', icon: Palette },
      { to: '/media/img-to-color', label: 'Image to Color', icon: Droplet },
      { to: '/media/webcam-snapshot', label: 'Webcam Snapshot', icon: Camera },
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
      { to: '/media/screen-recorder', label: 'Perekam Layar', icon: Monitor },
      { to: '/media/voice-recorder', label: 'Perekam Suara', icon: Mic },
      { to: '/media/text-to-speech', label: 'Text to Speech', icon: Volume2 },
      { to: '/media/speech-to-text', label: 'Speech to Text', icon: Mic },
      { to: '/media/video-speed', label: 'Kecepatan Video', icon: FastForward },
      { to: '/media/audio-visualizer', label: 'Audio Visualizer', icon: Activity },
      { to: '/media/morse-code', label: 'Sandi Morse Audio', icon: Radio },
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
      { to: '/dev/json-preview', label: 'JSON Preview', icon: FileJson },
      { to: '/dev/base64-encode', label: 'Base64 Encode/Decode', icon: Lock },
      { to: '/dev/url-encode', label: 'URL Encode/Decode', icon: Link2 },
      { to: '/dev/ip-check', label: 'Cek IP & Lokasi', icon: Globe },
      { to: '/dev/user-agent', label: 'Cek User Agent', icon: Smartphone },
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
      { to: '/calc/scientific', label: 'Kalkulator Saintifik', icon: Calculator },
      { to: '/calc/binary', label: 'Kalkulator Biner', icon: Binary },
      { to: '/calc/hex', label: 'Kalkulator Hex', icon: Hash },
      { to: '/calc/base-conv', label: 'Konverter Basis', icon: ArrowRightLeft },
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
      { to: '/gen/qr-text', label: 'QR Code Generator', icon: QrCode },
      { to: '/gen/password', label: 'Password Generator', icon: Key },
      { to: '/gen/random-num', label: 'Acak Angka', icon: ListOrdered },
      { to: '/gen/team-maker', label: 'Buat Tim', icon: Users },
      { to: '/gen/spinner', label: 'Roda Putar', icon: RotateCw },
    ]
  }
];

function CategoryGroup({ group }) {
  const location = useLocation();
  const { lang } = useParams();
  
  // Calculate full route for comparison
  const hasActive = group.items.some(item => location.pathname === `/${lang}${item.to}`);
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
            const targetRoute = `/${lang}${item.to}`;
            const isActive = location.pathname === targetRoute;
            return (
              <Link
                key={item.to}
                to={targetRoute}
                className={`flex items-center gap-2.5 px-3 py-[7px] text-[13px] rounded-lg transition-all duration-150 relative
                  ${isActive
                    ? `${group.bgActive} font-semibold shadow-sm`
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
              >
                {isActive && (
                  <span className={`absolute left-[-18px] top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full ${group.dotColor} shadow-sm`} />
                )}
                {item.icon && <item.icon size={14} className={isActive ? group.textColor : 'text-gray-400 opacity-80'} />}
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ isOpen, setIsOpen }) {
  const { lang } = useParams();
  
  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-[260px] bg-white border-r border-gray-200/80 flex flex-col h-full shrink-0 transition-transform duration-300 md:relative md:translate-x-0 ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}>
      {/* Logo */}
      <Link to={`/${lang}`} className="block px-5 py-5 border-b border-gray-100 group">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 flex items-center justify-center shrink-0">
            <img src={logoImg} alt="Toolday Logo" className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent leading-tight">Toolday</h1>
            <p className="text-[10px] text-gray-400 font-medium tracking-wide">ALL-IN-ONE UTILITY</p>
          </div>
          {/* Mobile close button */}
          <button onClick={() => setIsOpen(false)} className="md:hidden p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg">
            <X size={18} />
          </button>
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
