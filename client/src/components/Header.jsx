import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/img/logo-toolday.png';
import { menuData } from './Sidebar';

export default function Header({ toggleSidebar, isSidebarOpen }) {
  const location = useLocation();
  const { lang } = useParams();
  const navigate = useNavigate();

  const switchLanguage = (newLang) => {
    // Ganti routing misalnya dari /id/doc ke /en/doc
    const currentPath = location.pathname;
    const newPath = currentPath.replace(`/${lang}`, `/${newLang}`);
    
    // Ganti cookie untuk Google Translate
    document.cookie = `googtrans=/id/${newLang}; path=/`;
    document.cookie = `googtrans=/id/${newLang}; domain=${window.location.hostname}; path=/`;
    
    // Force reload agar Google Translate memuat ulang terjemahan dengan cookie baru
    window.location.href = window.location.origin + window.location.pathname + "#" + newPath;
    window.location.reload();
  };

  // Cari kategori yang sedang aktif berdasarkan path saat ini
  let activeCategoryData = null;
  for (const group of menuData) {
    if (group.items.some(item => location.pathname === `/${lang}${item.to}`)) {
      activeCategoryData = group;
      break;
    }
  }

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-30">
      {/* Top Bar */}
      <div className="px-5 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Mobile hamburger */}
          <button onClick={toggleSidebar} className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center md:hidden shrink-0">
              <img src={logoImg} alt="Toolday Logo" className="w-full h-full object-contain drop-shadow-sm" />
            </div>
            <Link to={`/${lang}`} className="text-lg font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              Toolday.org
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="bg-gray-100 rounded-lg p-1 hidden sm:flex items-center">
            <button 
              onClick={() => switchLanguage('id')} 
              className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${lang === 'id' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              ID
            </button>
            <button 
              onClick={() => switchLanguage('en')} 
              className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${lang === 'en' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              EN
            </button>
          </div>
          <a href="https://toolday.org" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-gray-600 transition-colors hidden sm:block">
            toolday.org
          </a>
        </div>
      </div>

      {/* Sub-Navbar SEO — Category Quick Links */}
      {activeCategoryData && (
        <nav className="px-5 pb-3 flex gap-2 overflow-x-auto scrollbar-none">
          {activeCategoryData.items.map(link => {
            const Icon = link.icon;
            const targetRoute = `/${lang}${link.to}`;
            const active = location.pathname === targetRoute;
            return (
              <Link
                key={link.to}
                to={targetRoute}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200
                  ${active 
                    ? `bg-gray-800 text-white shadow-md shadow-gray-200` 
                    : `${activeCategoryData.bgLight} ${activeCategoryData.textColor} hover:opacity-80`}`}
              >
                {Icon && <Icon size={13} />}
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
