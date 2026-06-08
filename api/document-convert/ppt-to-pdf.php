<?php
require_once '../config.php';

// PPT to PDF: PHP murni tidak mampu merender slide PowerPoint (.pptx) secara akurat
// karena melibatkan rendering grafis kompleks, animasi, font embedding, dll.
// Solusi: membutuhkan LibreOffice CLI atau API pihak ketiga.

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Konversi PPT ke PDF tidak dapat dilakukan dengan PHP murni. Rendering slide PowerPoint membutuhkan engine grafis seperti LibreOffice CLI. Fitur sedang dalam perencanaan integrasi.'
]);
