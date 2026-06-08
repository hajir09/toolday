<?php
require_once '../config.php';

if (!file_exists(__DIR__ . '/../vendor/autoload.php')) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Library belum terinstal. Jalankan: cd api && composer install'
    ]);
    exit;
}

require_once __DIR__ . '/../vendor/autoload.php';

use PhpOffice\PhpSpreadsheet\IOFactory;
use Mpdf\Mpdf;

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['file'])) {
    echo json_encode(['status' => 'error', 'message' => 'Upload file terlebih dahulu.']);
    exit;
}

$file = $_FILES['file'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

if (!in_array($ext, ['xlsx', 'xls'])) {
    echo json_encode(['status' => 'error', 'message' => 'Format harus .xlsx atau .xls']);
    exit;
}

try {
    $spreadsheet = IOFactory::load($file['tmp_name']);
    $sheet = $spreadsheet->getActiveSheet();
    
    // Build HTML table from spreadsheet
    $html = '<style>
        table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 10pt; }
        th, td { border: 1px solid #999; padding: 6px 8px; text-align: left; }
        th { background-color: #f0f0f0; font-weight: bold; }
        tr:nth-child(even) { background-color: #fafafa; }
    </style>';
    $html .= '<table>';
    
    $highestRow = $sheet->getHighestRow();
    $highestCol = $sheet->getHighestColumn();
    
    for ($row = 1; $row <= $highestRow; $row++) {
        $html .= '<tr>';
        $colIterator = $sheet->getColumnIterator('A', $highestCol);
        foreach ($colIterator as $column) {
            $cellValue = $sheet->getCell($column->getColumnIndex() . $row)->getFormattedValue();
            $tag = ($row === 1) ? 'th' : 'td';
            $html .= "<{$tag}>" . htmlspecialchars($cellValue) . "</{$tag}>";
        }
        $html .= '</tr>';
    }
    $html .= '</table>';
    
    // Convert to PDF
    $mpdf = new Mpdf([
        'tempDir' => sys_get_temp_dir(),
        'orientation' => 'L', // Landscape for spreadsheets
        'margin_left' => 10,
        'margin_right' => 10,
        'margin_top' => 15,
        'margin_bottom' => 10,
    ]);
    
    $mpdf->WriteHTML($html);
    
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
