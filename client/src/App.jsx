import { HashRouter, Routes, Route, Outlet, Link, Navigate, useNavigate, useParams, useLocation } from 'react-router-dom';
import { Suspense, lazy, useState as useReactState, useEffect as useReactEffect } from 'react';
import { ArrowRight, ChevronDown, Loader2 } from 'lucide-react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SEOManager from './components/SEOManager';
import AdBanner from './components/AdBanner';
import AdModal from './components/AdModal';
import SEOArticle from './components/SEOArticle';
import Footer from './components/Footer';
import { PrivacyPolicy, TermsOfService, AboutUs, ContactUs, Blog } from './pages/LegalPages';
import logoImg from './assets/img/logo-toolday.png';
import { menuData } from './components/Sidebar';

// === DOCUMENT TOOLS ===
const Paraphrase = lazy(() => import('./pages/DocumentTools/Paraphrase'));
const ArticleSpinner = lazy(() => import('./pages/DocumentTools/ArticleSpinner'));
const WordCount = lazy(() => import('./pages/DocumentTools/WordCount'));
const CaseConvert = lazy(() => import('./pages/DocumentTools/CaseConvert'));
const MarkdownHtml = lazy(() => import('./pages/DocumentTools/MarkdownHtml'));
const HtmlMarkdown = lazy(() => import('./pages/DocumentTools/HtmlMarkdown'));
const TextReverse = lazy(() => import('./pages/DocumentTools/TextReverse'));
const RemoveLineBreaks = lazy(() => import('./pages/DocumentTools/RemoveLineBreaks'));
const TextToSlug = lazy(() => import('./pages/DocumentTools/TextToSlug'));
const TextToDoc = lazy(() => import('./pages/DocumentTools/TextToDoc'));
// === MEDIA TOOLS ===
const JpgToPng = lazy(() => import('./pages/MediaTools/JpgToPng'));
const PngToJpg = lazy(() => import('./pages/MediaTools/PngToJpg'));
const WebpToJpg = lazy(() => import('./pages/MediaTools/WebpToJpg'));
const ColorPicker = lazy(() => import('./pages/MediaTools/ColorPicker'));
const ImgToColor = lazy(() => import('./pages/MediaTools/ImgToColor'));
const WebcamSnapshot = lazy(() => import('./pages/MediaTools/WebcamSnapshot'));

// === VIDEO & AUDIO TOOLS ===
const ScreenRecorder = lazy(() => import('./pages/VideoAudioTools/ScreenRecorder'));
const VoiceRecorder = lazy(() => import('./pages/VideoAudioTools/VoiceRecorder'));
const TextToSpeech = lazy(() => import('./pages/VideoAudioTools/TextToSpeech'));
const SpeechToText = lazy(() => import('./pages/VideoAudioTools/SpeechToText'));
const VideoSpeed = lazy(() => import('./pages/VideoAudioTools/VideoSpeed'));
const AudioVisualizer = lazy(() => import('./pages/VideoAudioTools/AudioVisualizer'));
const MorseCode = lazy(() => import('./pages/VideoAudioTools/MorseCode'));

// === DEVELOPER TOOLS ===
const JsonPreview = lazy(() => import('./pages/DeveloperTools/JsonPreview'));
const Base64Encode = lazy(() => import('./pages/DeveloperTools/Base64Encode'));
const UrlEncode = lazy(() => import('./pages/DeveloperTools/UrlEncode'));
const IpCheck = lazy(() => import('./pages/DeveloperTools/IpCheck'));
const UserAgent = lazy(() => import('./pages/DeveloperTools/UserAgent'));

// === CALCULATORS ===
const ScientificCalc = lazy(() => import('./pages/Calculators/ScientificCalc'));
const BinaryCalc = lazy(() => import('./pages/Calculators/BinaryCalc'));
const HexCalc = lazy(() => import('./pages/Calculators/HexCalc'));
const BaseConverter = lazy(() => import('./pages/Calculators/BaseConverter'));

// === GENERATORS ===
const QrText = lazy(() => import('./pages/Generators/QrText'));
const PasswordGen = lazy(() => import('./pages/Generators/PasswordGen'));
const RandomNum = lazy(() => import('./pages/Generators/RandomNum'));
const TeamMaker = lazy(() => import('./pages/Generators/TeamMaker'));
const SpinnerWheel = lazy(() => import('./pages/Generators/SpinnerWheel'));

// Loading spinner
const Loading = () => (
  <div className="flex justify-center items-center h-full">
    <div className="relative w-10 h-10">
      <div className="absolute inset-0 rounded-full border-2 border-gray-200"></div>
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-600 animate-spin"></div>
    </div>
  </div>
);

// Homepage

const Home = () => {
  const [activeCategory, setActiveCategory] = useReactState(null);
  const { lang } = useParams();

  return (
    <div className="max-w-4xl mx-auto animate-in">
      <div className="text-center mb-10 mt-8">
        <div className="w-20 h-20 mx-auto mb-5 flex items-center justify-center">
          <img src={logoImg} alt="Toolday Logo" className="w-full h-full object-contain drop-shadow-xl hover:scale-110 transition-transform duration-300" />
        </div>
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
          Selamat Datang di Toolday
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          Platform utilitas lengkap dengan <span className="font-semibold text-gray-700">37 alat</span> siap pakai. Pilih kategori di bawah untuk memulai.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {menuData.map(cat => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.category;
          return (
            <div key={cat.category} className={`bg-white rounded-2xl border transition-all duration-300 ${isActive ? 'border-indigo-300 shadow-md ring-4 ring-indigo-50' : 'border-gray-100 hover:border-gray-200 hover:shadow-sm'}`}>
              <button 
                onClick={() => setActiveCategory(isActive ? null : cat.category)}
                className="w-full p-5 flex items-center gap-4 text-left cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-md shrink-0`}>
                  <Icon size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-base mb-0.5">{cat.category}</h3>
                  <p className="text-xs text-gray-400">{cat.items.length} alat tersedia</p>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                  <ChevronDown size={18} className={`transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} />
                </div>
              </button>
              
              {isActive && (
                <div className="px-5 pb-5 pt-1 animate-in slide-in-from-top-2 fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-gray-100 pt-4 mt-1">
                    {cat.items.map(item => {
                      const SubIcon = item.icon;
                      const targetRoute = `/${lang}${item.to}`;
                      return (
                        <Link 
                          key={item.to} 
                          to={targetRoute}
                          className={`flex items-center gap-2 p-3 rounded-xl transition-all duration-200 group ${cat.bgLight} hover:shadow-sm`}
                        >
                          <div className={`w-6 h-6 rounded-lg ${cat.dotColor} bg-opacity-20 flex items-center justify-center shrink-0`}>
                            <SubIcon size={14} className={cat.textColor} />
                          </div>
                          <span className={`text-xs font-semibold flex-1 ${cat.textColor} truncate`}>{item.label}</span>
                          <ArrowRight size={14} className={`opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 ${cat.textColor}`} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Root Redirector based on IP Location
const RootRedirector = () => {
  const navigate = useNavigate();
  useReactEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        if (data.country_code === 'ID') {
          navigate('/id', { replace: true });
        } else {
          navigate('/en', { replace: true });
        }
      })
      .catch(() => navigate('/en', { replace: true }));
  }, [navigate]);

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="animate-spin text-blue-600 mx-auto mb-4" size={40} />
        <p className="text-gray-500 font-medium text-sm animate-pulse">Checking location...</p>
      </div>
    </div>
  );
};

// LangLayout handles Google Translate Injection
const LangLayout = () => {
  const { lang } = useParams();
  
  useReactEffect(() => {
    if (lang !== 'id' && lang !== 'en') return;

    const gtCookie = lang === 'en' ? '/id/en' : '/id/id';
    
    // Check if we need to reload to apply translation
    const currentCookie = document.cookie.split('; ').find(row => row.startsWith('googtrans='))?.split('=')[1];
    
    document.cookie = `googtrans=${gtCookie}; path=/`;
    document.cookie = `googtrans=${gtCookie}; domain=${window.location.hostname}; path=/`;

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      
      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement({
          pageLanguage: 'id',
          includedLanguages: 'id,en',
          autoDisplay: false
        }, 'google_translate_element');
      };
      document.body.appendChild(script);
    } else if (currentCookie !== gtCookie) {
      window.location.reload();
    }
  }, [lang]);

  if (lang !== 'id' && lang !== 'en') return <Navigate to="/" replace />;

  return (
    <>
      <div id="google_translate_element" className="hidden"></div>
      <Outlet />
    </>
  );
};

// Layout component
const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useReactState(false);
  const location = useLocation();

  // Tutup sidebar otomatis saat route berubah (di mobile) & Scroll ke atas
  useReactEffect(() => {
    setSidebarOpen(false);
    
    // Scroll body ke atas
    window.scrollTo(0, 0);
    
    // Scroll container utama ke atas jika menggunakan overflow-y-auto
    const mainElement = document.getElementById('main-scroll-container');
    if (mainElement) {
      mainElement.scrollTop = 0;
    }
  }, [location.pathname]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#FAFAFA]">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex flex-col flex-1 overflow-hidden w-full">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} isSidebarOpen={sidebarOpen} />
        <main id="main-scroll-container" className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col relative scroll-smooth">
        {/* Top Ad Banner (Full Width) */}
        <div className="mb-6 w-full hidden md:block">
          <AdBanner type="responsive" />
        </div>
        
        <Suspense fallback={<Loading />}>
          <div className="flex-1">
            <Outlet />
          </div>
        </Suspense>

        {/* SEO Dynamic Article (Hidden content booster for AdSense) */}
        <SEOArticle />

        {/* Bottom Ad Banner (Full Width) */}
        <div className="mt-8 w-full">
          <AdBanner type="responsive" />
        </div>

        {/* Global Footer */}
        <Footer />
      </main>
    </div>
    <AdModal />
  </div>
  );
};

function App() {
  // Global Interceptor & Badge Adder
  useReactEffect(() => {
    // 1. Click Interceptor untuk AdModal
    let intercepting = true;
    const clickHandler = (e) => {
      if (!intercepting) return;
      const target = e.target.closest('button, a');
      if (!target) return;
      
      const text = (target.innerText || target.textContent).toLowerCase();
      const isAction = text.includes('download') || 
                       text.includes('konversi') || 
                       text.includes('buat') || 
                       text.includes('generate') || 
                       text.includes('ekstrak') || 
                       text.includes('txt') || 
                       text.includes('pdf') || 
                       text.includes('word') || 
                       text.includes('excel');
                       
      if (isAction) {
        if (target.closest('nav') || target.closest('header') || target.closest('aside')) return;
        if (text.includes('copy') || text.includes('salin')) return;

        e.stopPropagation();
        e.preventDefault();
        
        window.dispatchEvent(new CustomEvent('showAdModal', { 
          detail: {
            onComplete: () => {
              intercepting = false;
              target.click(); 
              setTimeout(() => { intercepting = true; }, 1500); 
            }
          }
        }));
      }
    };
    document.addEventListener('click', clickHandler, true);

    // 2. Global Badge 'Gratis' Injector
    const addFreeLabel = () => {
      const buttons = document.querySelectorAll('button, a');
      buttons.forEach(btn => {
        // Skip if already labeled or if it's the AdModal close button
        if (btn.hasAttribute('data-free-labeled') || btn.title === 'Tutup') return;
        
        const text = (btn.innerText || btn.textContent || '').toLowerCase();
        const isAction = text.includes('download') || 
                         text.includes('konversi') || 
                         text.includes('buat') || 
                         text.includes('generate') || 
                         text.includes('ekstrak') || 
                         text.includes('txt') || 
                         text.includes('pdf') || 
                         text.includes('word') || 
                         text.includes('excel');
                         
        if (isAction && !text.includes('copy') && !text.includes('salin') && !btn.closest('nav') && !btn.closest('header') && !btn.closest('aside')) {
          btn.setAttribute('data-free-labeled', 'true');
          btn.classList.add('relative', 'free-labeled-btn');
        }
      });
    };

    addFreeLabel();
    const observer = new MutationObserver(() => addFreeLabel());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('click', clickHandler, true);
      observer.disconnect();
    };
  }, []);

  return (
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SEOManager />
      <Routes>
        <Route path="/" element={<RootRedirector />} />
        
        <Route path="/:lang" element={<LangLayout />}>
          <Route element={<Layout />}>
            <Route index element={<Home />} />

            {/* === 3.1 Document & Text Tools === */}
            <Route path="document/paraphrase" element={<Paraphrase />} />
          <Route path="document/spinner" element={<ArticleSpinner />} />
          <Route path="document/word-count" element={<WordCount />} />
          <Route path="document/case-convert" element={<CaseConvert />} />
          <Route path="document/markdown-html" element={<MarkdownHtml />} />
          <Route path="document/html-markdown" element={<HtmlMarkdown />} />
          <Route path="document/text-reverse" element={<TextReverse />} />
          <Route path="document/remove-line-breaks" element={<RemoveLineBreaks />} />
          <Route path="document/text-to-slug" element={<TextToSlug />} />
          <Route path="document/text-to-doc" element={<TextToDoc />} />

          {/* === 3.2 Media & Graphic Tools === */}
          <Route path="media/jpg-to-png" element={<JpgToPng />} />
          <Route path="media/png-to-jpg" element={<PngToJpg />} />
          <Route path="media/webp-to-jpg" element={<WebpToJpg />} />
          <Route path="media/color-picker" element={<ColorPicker />} />
          <Route path="media/img-to-color" element={<ImgToColor />} />
          <Route path="media/webcam-snapshot" element={<WebcamSnapshot />} />

          {/* === 3.3 Video & Audio Tools === */}
          <Route path="media/screen-recorder" element={<ScreenRecorder />} />
          <Route path="media/voice-recorder" element={<VoiceRecorder />} />
          <Route path="media/text-to-speech" element={<TextToSpeech />} />
          <Route path="media/speech-to-text" element={<SpeechToText />} />
          <Route path="media/video-speed" element={<VideoSpeed />} />
          <Route path="media/audio-visualizer" element={<AudioVisualizer />} />
          <Route path="media/morse-code" element={<MorseCode />} />

          {/* === 3.4 Developer Tools === */}
          <Route path="dev/json-preview" element={<JsonPreview />} />
          <Route path="dev/base64-encode" element={<Base64Encode />} />
          <Route path="dev/url-encode" element={<UrlEncode />} />
          <Route path="dev/ip-check" element={<IpCheck />} />
          <Route path="dev/user-agent" element={<UserAgent />} />

          {/* === 3.5 Calculators === */}
          <Route path="calc/scientific" element={<ScientificCalc />} />
          <Route path="calc/binary" element={<BinaryCalc />} />
          <Route path="calc/hex" element={<HexCalc />} />
          <Route path="calc/base-conv" element={<BaseConverter />} />

          {/* === 3.6 Generators === */}
          <Route path="gen/qr-text" element={<QrText />} />
          <Route path="gen/password" element={<PasswordGen />} />
          <Route path="gen/random-num" element={<RandomNum />} />
          <Route path="gen/team-maker" element={<TeamMaker />} />
          <Route path="gen/spinner" element={<SpinnerWheel />} />

            {/* === 3.7 Administrative & SEO Pages === */}
            <Route path="privacy" element={<PrivacyPolicy />} />
            <Route path="terms" element={<TermsOfService />} />
            <Route path="about" element={<AboutUs />} />
            <Route path="contact" element={<ContactUs />} />
            <Route path="blog" element={<Blog />} />
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
