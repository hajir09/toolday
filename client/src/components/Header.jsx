import { Link, useLocation } from 'react-router-dom';
import {
  FileText, Image as ImageIcon, Video, Code, Calculator, Zap,
  Wrench, Menu, X
} from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { to: '/document/word-count', icon: FileText, label: 'Alat Dokumen', color: 'text-blue-600 bg-blue-50 hover:bg-blue-100', activeColor: 'bg-blue-600 text-white shadow-md shadow-blue-200', prefix: '/document' },
  { to: '/media/color-picker', icon: ImageIcon, label: 'Alat Media', color: 'text-purple-600 bg-purple-50 hover:bg-purple-100', activeColor: 'bg-purple-600 text-white shadow-md shadow-purple-200', prefix: '/media' },
  { to: '/media/dl-video', icon: Video, label: 'Video & Audio', color: 'text-rose-600 bg-rose-50 hover:bg-rose-100', activeColor: 'bg-rose-600 text-white shadow-md shadow-rose-200', prefix: '/media/dl' },
  { to: '/dev/json-preview', icon: Code, label: 'Developer', color: 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100', activeColor: 'bg-emerald-600 text-white shadow-md shadow-emerald-200', prefix: '/dev' },
  { to: '/calc/scientific', icon: Calculator, label: 'Kalkulator', color: 'text-amber-600 bg-amber-50 hover:bg-amber-100', activeColor: 'bg-amber-600 text-white shadow-md shadow-amber-200', prefix: '/calc' },
  { to: '/gen/random-num', icon: Zap, label: 'Generator', color: 'text-cyan-600 bg-cyan-50 hover:bg-cyan-100', activeColor: 'bg-cyan-600 text-white shadow-md shadow-cyan-200', prefix: '/gen' },
];

export default function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActivePrefix = (prefix) => location.pathname.startsWith(prefix);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-30">
      {/* Top Bar */}
      <div className="px-5 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm md:hidden">
              <Wrench size={16} className="text-white" />
            </div>
            <h2 className="text-lg font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
              Toolday.org
            </h2>
          </div>
        </div>
        <a href="https://toolday.org" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-gray-600 transition-colors hidden sm:block">
          toolday.org
        </a>
      </div>

      {/* Sub-Navbar SEO — Category Quick Links */}
      <nav className="px-5 pb-3 flex gap-2 overflow-x-auto scrollbar-none">
        {navLinks.map(link => {
          const Icon = link.icon;
          const active = isActivePrefix(link.prefix);
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200
                ${active ? link.activeColor : link.color}`}
            >
              <Icon size={13} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
