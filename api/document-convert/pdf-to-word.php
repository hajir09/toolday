<?php
require_once '../config.php';

// PDF to Word: PHP murni tidak memiliki library yang mampu mengekstrak layout dan formatting
// dari PDF lalu merekonstruksinya ke format DOCX secara akurat.
// Solusi: membutuhkan binary eksternal seperti LibreOffice CLI atau layanan API pihak ketiga.

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Konversi PDF ke Word tidak dapat dilakukan dengan PHP murni. Fitur ini membutuhkan binary eksternal (LibreOffice) atau API pihak ketiga seperti CloudConvert. Fitur sedang dalam perencanaan integrasi.'
]);
