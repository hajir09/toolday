import React from 'react';
import { Link, useParams } from 'react-router-dom';

export default function Footer() {
  const { lang } = useParams();

  return (
    <footer className="mt-8 border-t border-gray-200 bg-white px-6 py-10 w-full rounded-t-3xl shadow-[0_-4px_20px_-15px_rgba(0,0,0,0.1)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand / Copy */}
        <div className="flex flex-col items-center md:items-start">
          <div className="text-xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent mb-1">
            Toolday.org
          </div>
          <p className="text-xs text-gray-400 font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} Hak Cipta Dilindungi Undang-Undang.<br className="hidden md:block" />
            Platform utilitas web gratis tanpa batas.
          </p>
        </div>

        {/* Legal & Administrative Links */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-gray-500">
          <Link to={`/${lang}/about`} className="hover:text-blue-600 transition-colors">Tentang Kami</Link>
          <Link to={`/${lang}/contact`} className="hover:text-blue-600 transition-colors">Hubungi Kami</Link>
          <Link to={`/${lang}/privacy`} className="hover:text-blue-600 transition-colors">Kebijakan Privasi</Link>
          <Link to={`/${lang}/terms`} className="hover:text-blue-600 transition-colors">Syarat Penggunaan</Link>
          <Link to={`/${lang}/blog`} className="hover:text-blue-600 transition-colors flex items-center gap-1">
            Blog <span className="bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.5 rounded-md leading-none">NEW</span>
          </Link>
        </nav>

      </div>
    </footer>
  );
}
