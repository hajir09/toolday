import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

// === DOCUMENT TOOLS ===
const PdfToWord = lazy(() => import('./pages/DocumentTools/PdfToWord'));
const WordToPdf = lazy(() => import('./pages/DocumentTools/WordToPdf'));
const ExcelToPdf = lazy(() => import('./pages/DocumentTools/ExcelToPdf'));
const PptToPdf = lazy(() => import('./pages/DocumentTools/PptToPdf'));
const TxtToPdf = lazy(() => import('./pages/DocumentTools/TxtToPdf'));
const UrlToPdf = lazy(() => import('./pages/DocumentTools/UrlToPdf'));
const Paraphrase = lazy(() => import('./pages/DocumentTools/Paraphrase'));
const ArticleSpinner = lazy(() => import('./pages/DocumentTools/ArticleSpinner'));
const WordCount = lazy(() => import('./pages/DocumentTools/WordCount'));
const CaseConvert = lazy(() => import('./pages/DocumentTools/CaseConvert'));

// === MEDIA TOOLS ===
const JpgToPng = lazy(() => import('./pages/MediaTools/JpgToPng'));
const PngToJpg = lazy(() => import('./pages/MediaTools/PngToJpg'));
const WebpToJpg = lazy(() => import('./pages/MediaTools/WebpToJpg'));
const RemoveBg = lazy(() => import('./pages/MediaTools/RemoveBg'));
const ColorPicker = lazy(() => import('./pages/MediaTools/ColorPicker'));
const ImgToColor = lazy(() => import('./pages/MediaTools/ImgToColor'));

// === VIDEO & AUDIO TOOLS ===
const DlVideo = lazy(() => import('./pages/VideoAudioTools/DlVideo'));
const DlMass = lazy(() => import('./pages/VideoAudioTools/DlMass'));
const DlAudio = lazy(() => import('./pages/VideoAudioTools/DlAudio'));
const CutterVid = lazy(() => import('./pages/VideoAudioTools/CutterVid'));
const CutterAud = lazy(() => import('./pages/VideoAudioTools/CutterAud'));
const VidToAud = lazy(() => import('./pages/VideoAudioTools/VidToAud'));
const AudToAud = lazy(() => import('./pages/VideoAudioTools/AudToAud'));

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
import { FileText, Image as ImageIconHome, Video as VideoHome, Code as CodeHome, Calculator as CalcHome, Zap as ZapHome, Wrench, ArrowRight } from 'lucide-react';

const categories = [
  { icon: FileText, label: 'Dokumen & Teks', count: 10, gradient: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-200', link: '/document/word-count' },
  { icon: ImageIconHome, label: 'Media & Grafis', count: 6, gradient: 'from-purple-500 to-purple-600', shadow: 'shadow-purple-200', link: '/media/color-picker' },
  { icon: VideoHome, label: 'Video & Audio', count: 7, gradient: 'from-rose-500 to-rose-600', shadow: 'shadow-rose-200', link: '/media/dl-video' },
  { icon: CodeHome, label: 'Developer', count: 5, gradient: 'from-emerald-500 to-emerald-600', shadow: 'shadow-emerald-200', link: '/dev/json-preview' },
  { icon: CalcHome, label: 'Kalkulator', count: 4, gradient: 'from-amber-500 to-amber-600', shadow: 'shadow-amber-200', link: '/calc/scientific' },
  { icon: ZapHome, label: 'Generator', count: 5, gradient: 'from-cyan-500 to-cyan-600', shadow: 'shadow-cyan-200', link: '/gen/random-num' },
];

const Home = () => (
  <div className="max-w-3xl mx-auto animate-in">
    <div className="text-center mb-10 mt-8">
      <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
        <Wrench size={28} className="text-white" />
      </div>
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
        Selamat Datang di Toolday
      </h1>
      <p className="text-gray-500 text-base max-w-md mx-auto">
        Platform utilitas lengkap dengan <span className="font-semibold text-gray-700">37 alat</span> siap pakai. Pilih kategori di bawah untuk memulai.
      </p>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {categories.map(cat => {
        const Icon = cat.icon;
        return (
          <a key={cat.label} href={`#${cat.link}`} className="group bg-white p-5 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center mb-3 shadow-md ${cat.shadow} group-hover:scale-110 transition-transform duration-300`}>
              <Icon size={20} className="text-white" />
            </div>
            <h3 className="font-bold text-gray-800 text-sm mb-0.5">{cat.label}</h3>
            <p className="text-xs text-gray-400">{cat.count} alat tersedia</p>
            <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-gray-400 group-hover:text-blue-600 transition-colors">
              Buka <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        );
      })}
    </div>
  </div>
);

// Layout component
const Layout = () => (
  <div className="flex h-screen overflow-hidden bg-[#FAFAFA]">
    <Sidebar />
    <div className="flex flex-col flex-1 overflow-hidden">
      <Header />
      <main className="flex-1 overflow-y-auto p-6">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  </div>
);

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          {/* === 3.1 Document & Text Tools === */}
          <Route path="document/pdf-to-word" element={<PdfToWord />} />
          <Route path="document/word-to-pdf" element={<WordToPdf />} />
          <Route path="document/excel-to-pdf" element={<ExcelToPdf />} />
          <Route path="document/ppt-to-pdf" element={<PptToPdf />} />
          <Route path="document/txt-to-pdf" element={<TxtToPdf />} />
          <Route path="document/url-to-pdf" element={<UrlToPdf />} />
          <Route path="document/paraphrase" element={<Paraphrase />} />
          <Route path="document/spinner" element={<ArticleSpinner />} />
          <Route path="document/word-count" element={<WordCount />} />
          <Route path="document/case-convert" element={<CaseConvert />} />

          {/* === 3.2 Media & Graphic Tools === */}
          <Route path="media/jpg-to-png" element={<JpgToPng />} />
          <Route path="media/png-to-jpg" element={<PngToJpg />} />
          <Route path="media/webp-to-jpg" element={<WebpToJpg />} />
          <Route path="media/remove-bg" element={<RemoveBg />} />
          <Route path="media/color-picker" element={<ColorPicker />} />
          <Route path="media/img-to-color" element={<ImgToColor />} />

          {/* === 3.3 Video & Audio Tools === */}
          <Route path="media/dl-video" element={<DlVideo />} />
          <Route path="media/dl-mass" element={<DlMass />} />
          <Route path="media/dl-audio" element={<DlAudio />} />
          <Route path="media/cutter-vid" element={<CutterVid />} />
          <Route path="media/cutter-aud" element={<CutterAud />} />
          <Route path="media/vid-to-aud" element={<VidToAud />} />
          <Route path="media/aud-to-aud" element={<AudToAud />} />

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
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
