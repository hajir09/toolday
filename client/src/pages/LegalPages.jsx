import React from 'react';

export function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto animate-in prose prose-sm md:prose-base text-gray-600 bg-white p-6 md:p-10 rounded-2xl border border-gray-200 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Kebijakan Privasi (Privacy Policy)</h1>
      <p>Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}</p>
      <p>Di <strong>Toolday.org</strong>, privasi pengunjung kami adalah salah satu prioritas utama kami. Dokumen Kebijakan Privasi ini berisi jenis informasi yang dikumpulkan dan dicatat oleh Toolday.org serta bagaimana kami menggunakannya.</p>
      
      <h3>1. Pemrosesan Data Klien (Client-Side Processing)</h3>
      <p>Komitmen utama kami adalah keamanan data Anda. Sebagian besar alat yang kami sediakan beroperasi penuh di sisi peramban (client-side browser). Ini berarti <strong>file, dokumen, gambar, atau teks yang Anda proses tidak pernah diunggah ke server kami</strong>. Semua manipulasi data terjadi secara lokal di perangkat keras Anda sendiri.</p>

      <h3>2. Informasi Log dan Analitik</h3>
      <p>Toolday.org menggunakan file log standar industri. Kami menggunakan Google Analytics untuk mengumpulkan metrik lalu lintas situs secara anonim, yang mencakup alamat IP (dianonimkan), jenis peramban (browser), Penyedia Layanan Internet (ISP), tanggal dan cap waktu, serta halaman perujuk/keluar. Data ini sama sekali tidak ditautkan dengan informasi pribadi yang dapat diidentifikasi.</p>

      <h3>3. Cookie dan Web Beacon</h3>
      <p>Seperti situs web modern lainnya, Toolday.org menggunakan 'cookies'. Cookie ini digunakan untuk menyimpan preferensi pengunjung dan mengoptimalkan pengalaman pengguna kami dengan menyesuaikan konten halaman web berdasarkan tipe peramban.</p>

      <h3>4. Mitra Iklan Pihak Ketiga (Google AdSense)</h3>
      <p>Google adalah salah satu vendor pihak ketiga di situs kami. Mereka juga menggunakan cookie (DART cookies) untuk menayangkan iklan kepada pengunjung situs web kami berdasarkan kunjungan mereka sebelumnya. Server iklan pihak ketiga menggunakan teknologi seperti cookie atau Web Beacon yang langsung dikirim ke browser pengguna. Mereka secara otomatis menerima alamat IP Anda saat ini terjadi untuk mengukur efektivitas kampanye iklan mereka.</p>

      <h3>5. Persetujuan</h3>
      <p>Dengan menggunakan situs web kami (Toolday.org), Anda dengan ini menyetujui Kebijakan Privasi kami dan menyetujui syarat-syaratnya.</p>
    </div>
  );
}

export function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto animate-in prose prose-sm md:prose-base text-gray-600 bg-white p-6 md:p-10 rounded-2xl border border-gray-200 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Syarat dan Ketentuan (Terms of Service)</h1>
      <p>Dengan mengakses atau menggunakan Toolday.org, Anda setuju untuk terikat oleh Ketentuan Layanan ini. Jika Anda tidak setuju dengan bagian mana pun dari ketentuan ini, Anda dilarang menggunakan atau mengakses situs ini.</p>
      
      <h3>1. Penggunaan Layanan</h3>
      <p>Semua layanan dan utilitas (tools) yang disediakan oleh Toolday.org bersifat "sebagaimana adanya" (as is) dan ditujukan untuk penggunaan personal maupun komersial dasar secara gratis. Anda setuju untuk tidak menyalahgunakan alat ini untuk kegiatan ilegal, penipuan, peretasan, atau aktivitas siber yang melanggar hukum setempat dan internasional.</p>

      <h3>2. Modifikasi Layanan</h3>
      <p>Toolday.org berhak kapan saja untuk mengubah atau menghentikan, untuk sementara waktu atau secara permanen, fitur utilitas mana pun dengan atau tanpa pemberitahuan sebelumnya.</p>

      <h3>3. Batasan Tanggung Jawab (Disclaimer)</h3>
      <p>Situs ini tidak dapat menjamin ketersediaan 100% tanpa gangguan. Kami tidak bertanggung jawab atas hilangnya data, kerugian finansial, atau kerusakan lain yang mungkin timbul akibat ketergantungan penuh terhadap hasil konversi, penghitungan, atau *generate* yang dihasilkan oleh alat di situs ini. Anda bertanggung jawab penuh untuk melakukan verifikasi ulang pada output yang sangat krusial.</p>

      <h3>4. Tautan ke Situs Web Pihak Ketiga</h3>
      <p>Situs web kami mungkin berisi tautan ke situs web pihak ketiga atau iklan yang tidak dimiliki atau dikontrol oleh Toolday.org. Kami tidak memiliki kendali atas, dan tidak bertanggung jawab atas konten, kebijakan privasi, atau praktik dari situs web pihak ketiga mana pun.</p>
    </div>
  );
}

export function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto animate-in prose prose-sm md:prose-base text-gray-600 bg-white p-6 md:p-10 rounded-2xl border border-gray-200 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Tentang Kami (About Us)</h1>
      <p>Selamat datang di <strong>Toolday.org</strong>, portal utama Anda untuk menyelesaikan berbagai macam tugas digital harian secara instan, aman, dan tanpa biaya sepeser pun.</p>
      
      <h3>Visi Kami</h3>
      <p>Visi kami lahir dari rasa frustrasi komunal terhadap kurangnya alat utilitas online yang benar-benar gratis, tidak dipenuhi *paywall* terselubung, dan tidak membahayakan privasi pengguna. Tujuan kami sederhana: mendemokratisasi akses ke alat-alat esensial seperti konverter dokumen, generator sandi, palet warna, dan manipulasi teks untuk semua orang di mana saja.</p>

      <h3>Teknologi dan Keamanan</h3>
      <p>Toolday dikembangkan oleh tim developer yang memiliki obsesi terhadap performa dan keamanan. Dengan memanfaatkan kapabilitas komputasi browser (*Client-Side Rendering*), kami berhasil menciptakan puluhan aplikasi web berat yang kini bisa berlari sangat kencang langsung di atas memori perangkat Anda, meminimalisir risiko kebocoran data (Data Breach) secara ekstrem karena data tak perlu berpindah ke server kami.</p>

      <p>Kami harap Anda menikmati menggunakan *tools* kami seperti kami sangat menikmati mengembangkannya untuk Anda!</p>
    </div>
  );
}

export function ContactUs() {
  return (
    <div className="max-w-4xl mx-auto animate-in bg-white p-6 md:p-10 rounded-2xl border border-gray-200 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Hubungi Kami (Contact Us)</h1>
      <p className="text-gray-500 mb-8">Punya pertanyaan, saran fitur baru, atau ingin melaporkan kendala teknis (bug)? Jangan ragu untuk menghubungi tim administrasi Toolday melalui saluran di bawah ini.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold text-gray-700 text-lg mb-2">Informasi Kontak</h3>
          <ul className="space-y-3 text-gray-600">
            <li><strong>Email Dukungan Utama:</strong> support@toolday.org</li>
            <li><strong>Kemitraan/Iklan:</strong> partnership@toolday.org</li>
            <li><strong>Waktu Operasional:</strong> Senin - Jumat (09:00 - 17:00 WIB)</li>
          </ul>
          <p className="text-sm text-gray-400 mt-6">Kami berusaha merespons semua tiket dukungan teknis paling lambat 2x24 jam di hari kerja.</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
          <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); alert("Pesan berhasil dikirim ke server (Simulasi)."); }}>
            <input type="text" placeholder="Nama Lengkap" required className="px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="email" placeholder="Alamat Email Anda" required className="px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" />
            <select className="px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 text-gray-600">
              <option value="">-- Pilih Topik --</option>
              <option value="bug">Laporan Bug/Error</option>
              <option value="feature">Saran Alat Baru</option>
              <option value="business">Kerjasama Bisnis</option>
              <option value="other">Lainnya</option>
            </select>
            <textarea placeholder="Pesan Anda..." required className="px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"></textarea>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition-colors">Kirim Pesan Sekarang</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function Blog() {
  return (
    <div className="max-w-4xl mx-auto animate-in bg-white p-6 md:p-10 rounded-2xl border border-gray-200 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Blog & Edukasi Toolday</h1>
      <p className="text-gray-500 mb-8">Kumpulan artikel informatif, tutorial mendalam, dan tips trik seputar optimalisasi kerja digital.</p>
      
      <div className="space-y-6">
        <article className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Tutorial</span>
          <h2 className="text-xl font-bold text-gray-800 mt-1 mb-2">5 Alasan Mengapa Anda Wajib Mengubah Resolusi Gambar (WebP to JPG) untuk SEO Web</h2>
          <p className="text-gray-600 text-sm mb-4">Dalam panduan ini, kita akan membahas mengapa kecepatan muat halaman sangat dipengaruhi oleh rasio dan kompresi gambar yang tepat, serta bagaimana alat konversi kami membantu website Anda mendapatkan skor Lighthouse 100.</p>
          <span className="text-sm text-gray-400">Dipublikasikan: 24 Sep 2023 • Estimasi Baca: 5 Menit</span>
        </article>

        <article className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer">
          <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">Produktivitas</span>
          <h2 className="text-xl font-bold text-gray-800 mt-1 mb-2">Bahaya Menggunakan Password Lemah & Cara Kerja Password Generator Algoritma SHA-256</h2>
          <p className="text-gray-600 text-sm mb-4">Membongkar teknik peretasan brute-force dan memberikan penjelasan matematis mengapa membuat kata sandi secara acak yang mengandung simbol dan angka lebih kuat ratusan juta kali lipat dibanding tanggal lahir Anda.</p>
          <span className="text-sm text-gray-400">Dipublikasikan: 12 Okt 2023 • Estimasi Baca: 7 Menit</span>
        </article>

        <article className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Desain Grafis</span>
          <h2 className="text-xl font-bold text-gray-800 mt-1 mb-2">Psikologi Palet Warna: Bagaimana Memilih HEX/RGB yang Menarik untuk Branding Logo</h2>
          <p className="text-gray-600 text-sm mb-4">Mempelajari cara menggunakan fitur Image Color Picker untuk meniru estetik warna dari merek-merek ternama di dunia dan menerapkannya langsung ke proyek CSS Anda.</p>
          <span className="text-sm text-gray-400">Dipublikasikan: 03 Nov 2023 • Estimasi Baca: 4 Menit</span>
        </article>
      </div>
    </div>
  );
}
