<?php
require_once '../config.php';

// Check if Composer autoload exists
if (!file_exists(__DIR__ . '/../vendor/autoload.php')) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Library belum terinstal. Jalankan: cd api && composer install'
    ]);
    exit;
}

require_once __DIR__ . '/../vendor/autoload.php';

use PhpOffice\PhpWord\IOFactory as WordIOFactory;
use Mpdf\Mpdf;

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['file'])) {
    echo json_encode(['status' => 'error', 'message' => 'Upload file terlebih dahulu.']);
    exit;
}

$file = $_FILES['file'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

if (!in_array($ext, ['doc', 'docx'])) {
    echo json_encode(['status' => 'error', 'message' => 'Format harus .doc atau .docx']);
    exit;
}

try {
    // Read Word document
    $phpWord = WordIOFactory::load($file['tmp_name']);
    
    // Convert to HTML first
    $htmlWriter = WordIOFactory::createWriter($phpWord, 'HTML');
    
    // Capture HTML output
    ob_start();
    $htmlWriter->save('php://output');
    $htmlContent = ob_get_clean();
    
    // Convert HTML to PDF using mPDF
    $mpdf = new Mpdf([
        'tempDir' => sys_get_temp_dir(),
        'margin_left' => 15,
        'margin_right' => 15,
        'margin_top' => 15,
        'margin_bottom' => 15,
    ]);
    $mpdf->WriteHTML($htmlContent);
    
    $outputName = pathinfo($file['name'], PATHINFO_FILENAME) . '.pdf';
    header('Content-Type: application/pdf');
    header('Content-Disposition: attachment; filename="' . $outputName . '"');
    $mpdf->Output($outputName, \Mpdf\Output\Destination::DOWNLOAD);
    exit;

} catch (\Exception $e) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Gagal konversi: ' . $e->getMessage()
    ]);
    exit;
}
