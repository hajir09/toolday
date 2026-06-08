import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const seoData = {
  '/': {
    title: 'Toolday - 37+ Web Tools Lengkap & Gratis Tanpa Login',
    description: 'Platform alat web gratis terlengkap: pengolah dokumen, konverter media, developer tools, kalkulator, generator QR Code, audio visualizer, & pembuat password.',
    keywords: 'web tools, utilitas online, toolday, konversi dokumen, edit foto online, alat gratis, web app tools'
  },
  // DOCUMENT TOOLS
  '/document/paraphrase': {
    title: 'Parafrase Teks Online Gratis - Susun Ulang Kalimat | Toolday',
    description: 'Alat parafrase teks otomatis untuk menyusun ulang kalimat agar terhindar dari plagiarisme. Gratis dan mudah digunakan tanpa batasan.',
    keywords: 'parafrase teks, rephrase online, anti plagiat, rewrite artikel, toolday'
  },
  '/document/spinner': {
    title: 'Article Spinner Bahasa Indonesia Gratis | Toolday',
    description: 'Tulis ulang artikel Anda dengan cepat menggunakan Article Spinner. Ubah sinonim dan struktur kalimat untuk konten unik SEO friendly.',
    keywords: 'article spinner indonesia, rewrite artikel, spinner artikel gratis'
  },
  '/document/word-count': {
    title: 'Penghitung Kata & Karakter Online Cepat | Toolday',
    description: 'Hitung jumlah kata, karakter, paragraf, dan estimasi waktu baca dari teks Anda secara akurat dan real-time.',
    keywords: 'word counter, penghitung kata, hitung huruf karakter, cek jumlah kata'
  },
  '/document/case-convert': {
    title: 'Pengubah Huruf Besar/Kecil (Case Converter) | Toolday',
    description: 'Ubah teks menjadi UPPERCASE, lowercase, Title Case, atau aLTeRnAtInG cAsE dengan sekali klik tanpa aplikasi tambahan.',
    keywords: 'case converter, ubah huruf besar kecil, uppercase lowercase generator'
  },
  '/document/markdown-html': {
    title: 'Markdown to HTML Converter Online | Toolday',
    description: 'Konversi kode Markdown menjadi tag HTML bersih secara instan. Cocok untuk blogger dan developer web.',
    keywords: 'markdown to html, md to html converter, generator html'
  },
  '/document/html-markdown': {
    title: 'HTML to Markdown Converter | Toolday',
    description: 'Ubah kode HTML menjadi format Markdown yang mudah dibaca. Alat instan tanpa instalasi.',
    keywords: 'html to markdown, html ke md, konversi html ke markdown'
  },
  '/document/text-reverse': {
    title: 'Pembalik Teks (Text Reverser) & Kata | Toolday',
    description: 'Balikkan susunan huruf atau kata dalam teks Anda dari belakang ke depan secara otomatis.',
    keywords: 'pembalik teks, text reverser, tulisan terbalik, reverse string'
  },
  '/document/remove-line-breaks': {
    title: 'Penghapus Spasi & Baris Kosong (Remove Line Breaks) | Toolday',
    description: 'Bersihkan teks berantakan dengan menghapus spasi ganda, enter, dan baris kosong dengan sekali klik.',
    keywords: 'remove line breaks, hapus enter teks, gabung baris, hapus spasi berlebih'
  },
  '/document/text-to-slug': {
    title: 'URL Slug Generator (Text to Slug) | Toolday',
    description: 'Ubah judul artikel atau teks menjadi URL Slug yang ramah SEO dan valid dengan cepat.',
    keywords: 'slug generator, text to slug, buat url seo friendly'
  },
  '/document/text-to-doc': {
    title: 'Teks ke Dokumen (TXT, PDF, Word, Excel) Online | Toolday',
    description: 'Konversi teks biasa (plain text) Anda menjadi berbagai format file dokumen siap unduh (TXT, Markdown, CSV, Excel, Word, PDF) secara instan tanpa perlu mendaftar.',
    keywords: 'text to pdf, text to word, text to excel, text to csv, text to markdown, plain text converter, pembuat dokumen online gratis, txt to pdf, konversi teks ke word'
  },
  // MEDIA TOOLS
  '/media/jpg-to-png': {
    title: 'Konverter JPG ke PNG Transparan High Quality | Toolday',
    description: 'Ubah format gambar JPG menjadi PNG kualitas tinggi dengan mudah dan cepat tanpa kehilangan resolusi.',
    keywords: 'jpg ke png, konversi gambar, jpg to png hd'
  },
  '/media/png-to-jpg': {
    title: 'Konverter PNG ke JPG Ukuran Kecil | Toolday',
    description: 'Kompres dan ubah gambar PNG menjadi JPG untuk menghemat ruang penyimpanan web Anda.',
    keywords: 'png to jpg, konversi png ke jpg, kompres gambar'
  },
  '/media/webp-to-jpg': {
    title: 'WebP to JPG / PNG Converter Online | Toolday',
    description: 'Konversi gambar format WebP ke format standar JPG atau PNG yang didukung semua perangkat.',
    keywords: 'webp to jpg, webp converter, ubah webp ke jpg'
  },
  '/media/color-picker': {
    title: 'Color Picker & Palet Warna CSS/HEX | Toolday',
    description: 'Alat seleksi warna (color picker) untuk web developer dan desainer grafis. Dapatkan kode HEX, RGB, dan HSL.',
    keywords: 'color picker, warna hex, kode rgb, palet warna css'
  },
  '/media/img-to-color': {
    title: 'Ekstrak Kode Warna dari Gambar (Image Color Picker) | Toolday',
    description: 'Ambil kode warna spesifik (HEX/RGB) langsung dari dalam gambar atau foto. Pengekstrak palet warna otomatis.',
    keywords: 'image color picker, ambil warna dari gambar, ekstrak warna foto'
  },
  '/media/webcam-snapshot': {
    title: 'Kamera Web (Webcam Snapshot) Online | Toolday',
    description: 'Ambil foto menggunakan webcam dari browser web Anda secara instan dan aman.',
    keywords: 'webcam online, ambil foto web, kamera browser'
  },
  // VIDEO & AUDIO TOOLS
  '/media/screen-recorder': {
    title: 'Perekam Layar (Screen Recorder) Tanpa Watermark | Toolday',
    description: 'Rekam layar komputer atau tab browser Anda menjadi video gratis, tanpa batas waktu, dan tanpa watermark.',
    keywords: 'screen recorder online, rekam layar pc, perekam layar gratis tanpa watermark'
  },
  '/media/voice-recorder': {
    title: 'Perekam Suara (Voice Recorder) Web | Toolday',
    description: 'Rekam suara dan audio dari mikrofon secara langsung via browser web lalu simpan ke MP3/WebM.',
    keywords: 'voice recorder, rekam suara online, perekam audio web'
  },
  '/media/text-to-speech': {
    title: 'Text to Speech (Ubah Teks Jadi Suara Alami) | Toolday',
    description: 'Konversi tulisan menjadi ucapan (suara manusia asli) dengan berbagai pilihan bahasa secara gratis tanpa kuota.',
    keywords: 'text to speech, teks ke suara, suara google, pembaca teks online'
  },
  '/media/speech-to-text': {
    title: 'Speech to Text (Suara ke Teks) Akurat | Toolday',
    description: 'Ubah ucapan atau suara dari mikrofon Anda menjadi teks tertulis otomatis. Voice typing akurat.',
    keywords: 'speech to text, suara ke teks, voice typing indonesia, dikte online'
  },
  '/media/video-speed': {
    title: 'Pengubah Kecepatan Video (Fast/Slow Motion) | Toolday',
    description: 'Percepat atau perlambat video Anda tanpa harus menginstal software editing berat. Proses langsung di browser.',
    keywords: 'video speed changer, percepat video, slow motion video online'
  },
  '/media/audio-visualizer': {
    title: 'Audio Visualizer Maker 4K Gratis | Toolday',
    description: 'Buat video spektrum gelombang audio/musik (visualizer) estetik 4K untuk YouTube/TikTok. Mendukung logo/cover album.',
    keywords: 'audio visualizer maker, buat video musik spektrum, pembuat gelombang audio, music visualizer'
  },
  '/media/morse-code': {
    title: 'Penerjemah Sandi Morse dengan Audio | Toolday',
    description: 'Terjemahkan teks ke Sandi Morse (titik & garis) lengkap dengan output suara beep audio yang bisa diunduh.',
    keywords: 'sandi morse translator, morse code audio, terjemahan morse'
  },
  // DEVELOPER TOOLS
  '/dev/json-preview': {
    title: 'JSON Formatter & Validator Online | Toolday',
    description: 'Format, validasi, dan percantik (beautify) data JSON Anda agar mudah dibaca dan dianalisis.',
    keywords: 'json formatter, json validator, json beautifier, view json'
  },
  '/dev/base64-encode': {
    title: 'Base64 Encoder & Decoder | Toolday',
    description: 'Konversi teks string atau data ke format Base64 dan sebaliknya secara aman di browser klien.',
    keywords: 'base64 encode, base64 decode, konversi base64'
  },
  '/dev/url-encode': {
    title: 'URL Encoder & Decoder Online | Toolday',
    description: 'Lakukan URL Encoding (percent-encoding) untuk menyandikan karakter spesial dalam link URL website.',
    keywords: 'url encode, url decode, percent encoding'
  },
  '/dev/ip-check': {
    title: 'Cek IP Address Saya (My IP Lookup) | Toolday',
    description: 'Ketahui Alamat IP publik Anda, lokasi ISP, negara, dan detail koneksi jaringan internet Anda saat ini.',
    keywords: 'cek ip address, my ip, lokasi ip address saya'
  },
  '/dev/user-agent': {
    title: 'Cek User Agent Browser | Toolday',
    description: 'Lihat data lengkap User-Agent, versi browser, OS, dan informasi device Anda yang terekam oleh web.',
    keywords: 'what is my user agent, cek browser user agent, info browser'
  },
  // CALCULATORS
  '/calc/scientific': {
    title: 'Kalkulator Ilmiah (Scientific Calculator) Online | Toolday',
    description: 'Kalkulator ilmiah gratis dengan fungsi matematika lanjutan seperti sin, cos, tan, logaritma, akar, dan pangkat.',
    keywords: 'kalkulator ilmiah, scientific calculator, kalkulator matematika online'
  },
  '/calc/binary': {
    title: 'Kalkulator Biner (Operasi Bitwise) | Toolday',
    description: 'Lakukan operasi penjumlahan, pengurangan, AND, OR, XOR, dan bitwise shift pada angka biner (basis 2).',
    keywords: 'kalkulator biner, operasi bitwise, binary calculator'
  },
  '/calc/hex': {
    title: 'Kalkulator Hexadesimal | Toolday',
    description: 'Kalkulator khusus untuk menghitung operasi aritmatika pada angka berformat Hexadesimal (basis 16).',
    keywords: 'kalkulator hex, hexadecimal calculator, hitung hex'
  },
  '/calc/base-conv': {
    title: 'Konverter Basis Angka (Base Converter) | Toolday',
    description: 'Ubah angka antar basis numerik dengan mudah: Desimal (10), Biner (2), Oktal (8), dan Hexadesimal (16).',
    keywords: 'base converter, konversi bilangan, desimal ke biner, biner ke hex'
  },
  // GENERATORS
  '/gen/qr-text': {
    title: 'QR Code Generator Pro Gratis | Buat QR Code Custom | Toolday',
    description: 'Buat QR Code kustom HD dengan sisipan logo di tengah, gradasi warna estetik, dan berbagai bentuk pola/titik. Bebas tanpa batas expired.',
    keywords: 'qr code generator gratis, buat qr code logo, custom qr code, qr maker'
  },
  '/gen/password': {
    title: 'Pembuat Password Acak Kuat (Password Generator) | Toolday',
    description: 'Hasilkan kata sandi (password) acak yang sangat kuat, aman, dan sulit diretas untuk mengamankan akun Anda.',
    keywords: 'password generator, buat kata sandi kuat, random password'
  },
  '/gen/random-num': {
    title: 'Generator Angka Acak (Random Number Picker) | Toolday',
    description: 'Acak dan pilih nomor acak dalam rentang nilai tertentu. Sangat berguna untuk undian, giveaway, atau game.',
    keywords: 'angka acak, random number generator, undian angka'
  },
  '/gen/team-maker': {
    title: 'Pembuat Tim Acak (Random Team Generator) | Toolday',
    description: 'Bagi daftar nama ke dalam beberapa kelompok atau tim secara acak, adil, dan dramatis. Cocok untuk kelas dan game.',
    keywords: 'team generator, buat kelompok acak, bagi tim otomatis, random group maker'
  },
  '/gen/spinner': {
    title: 'Roda Putar Undian (Wheel Spinner) Online | Toolday',
    description: 'Roda rolet acak untuk memilih nama, pemenang undian, atau keputusan secara seru dengan efek suara drumroll yang dramatis.',
    keywords: 'roda putar undian, wheel spinner, spin the wheel, random picker wheel, rolet nama'
  }
};

export default function SEOManager() {
  const location = useLocation();

  useEffect(() => {
    // Determine canonical path
    const path = location.pathname;
    const data = seoData[path] || {
      title: 'Toolday - Kumpulan Web Tools & Utilitas Praktis',
      description: 'Gunakan berbagai alat bantu canggih untuk produktivitas dokumen, desain, dan coding. Gratis 100% tanpa registrasi.',
      keywords: 'tools online, utilitas, alat web gratis, toolday'
    };

    // 1. Update Title
    document.title = data.title;
    
    // Helper to update or create meta tags
    const setMeta = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };

    const setOgMeta = (property, content) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    // 2. Standard SEO Meta
    setMeta('description', data.description);
    setMeta('keywords', data.keywords);
    
    // 3. Open Graph (Facebook/WhatsApp share)
    setOgMeta('og:title', data.title);
    setOgMeta('og:description', data.description);
    setOgMeta('og:url', window.location.href);
    setOgMeta('og:type', 'website');
    setOgMeta('og:site_name', 'Toolday');

    // 4. Twitter Cards
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', data.title);
    setMeta('twitter:description', data.description);

    // 5. Send Google Analytics Pageview
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', 'G-1SJLZ9CJP2', {
        page_path: path,
        page_title: data.title
      });
    }

  }, [location.pathname]);

  return null;
}
