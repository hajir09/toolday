<?php
require_once '../config.php';

// URL to PDF: Mengkonversi halaman web menjadi PDF membutuhkan headless browser
// (seperti Puppeteer/Chrome headless) untuk merender CSS, JavaScript, dan aset web.
// PHP murni tidak dapat melakukan rendering halaman web.

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Konversi Web ke PDF membutuhkan headless browser (Puppeteer/Chrome) yang tidak tersedia di lingkungan PHP murni. Fitur sedang dalam perencanaan integrasi dengan layanan rendering eksternal.'
]);
