<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['file'])) {
    echo json_encode(['status' => 'error', 'message' => 'Upload file terlebih dahulu.']);
    exit;
}

$file = $_FILES['file'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

if ($ext !== 'txt') {
    echo json_encode(['status' => 'error', 'message' => 'Format harus .txt']);
    exit;
}

$textContent = file_get_contents($file['tmp_name']);
if ($textContent === false) {
    echo json_encode(['status' => 'error', 'message' => 'Gagal membaca file.']);
    exit;
}

// Convert encoding if needed
$textContent = mb_convert_encoding($textContent, 'UTF-8', 'auto');

// Simple PDF generation using raw PDF syntax (no library needed)
$lines = explode("\n", $textContent);
$fontSize = 12;
$lineHeight = 14;
$marginTop = 750;
$marginLeft = 50;
$pageWidth = 595; // A4
$pageHeight = 842;
$maxLinesPerPage = intval(($marginTop - 50) / $lineHeight);

// Split into pages
$pages = array_chunk($lines, $maxLinesPerPage);
if (empty($pages)) $pages = [['']];

// Build PDF
$objects = [];
$objectId = 0;

// Helper to add object
$addObj = function($content) use (&$objects, &$objectId) {
    $objectId++;
    $objects[$objectId] = $content;
    return $objectId;
};

// Object 1: Catalog
$catalogId = $addObj('');
// Object 2: Pages
$pagesId = $addObj('');
// Object 3: Font
$fontId = $addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");

// Create page objects
$pageIds = [];
foreach ($pages as $pageLines) {
    // Stream content
    $stream = "BT\n/F1 {$fontSize} Tf\n";
    $y = $marginTop;
    foreach ($pageLines as $line) {
        $line = str_replace(['\\', '(', ')'], ['\\\\', '\\(', '\\)'], $line);
        $line = rtrim($line);
        // Convert non-ASCII to ? for basic Helvetica font
        $line = preg_replace('/[^\x20-\x7E]/', '?', $line);
        $stream .= "{$marginLeft} {$y} Td\n({$line}) Tj\n-{$marginLeft} -{$lineHeight} Td\n";
        $y -= $lineHeight;
    }
    $stream .= "ET\n";
    
    $streamId = $addObj("<< /Length " . strlen($stream) . " >>\nstream\n{$stream}endstream");
    
    $pageId = $addObj("<< /Type /Page /Parent {$pagesId} 0 R /MediaBox [0 0 {$pageWidth} {$pageHeight}] /Contents {$streamId} 0 R /Resources << /Font << /F1 {$fontId} 0 R >> >> >>");
    $pageIds[] = $pageId;
}

// Update catalog
$pageRefs = implode(' ', array_map(fn($id) => "{$id} 0 R", $pageIds));
$objects[$pagesId] = "<< /Type /Pages /Kids [{$pageRefs}] /Count " . count($pageIds) . " >>";
$objects[$catalogId] = "<< /Type /Catalog /Pages {$pagesId} 0 R >>";

// Build final PDF
$pdf = "%PDF-1.4\n";
$offsets = [];

foreach ($objects as $id => $content) {
    $offsets[$id] = strlen($pdf);
    $pdf .= "{$id} 0 obj\n{$content}\nendobj\n";
}

$xrefOffset = strlen($pdf);
$pdf .= "xref\n0 " . ($objectId + 1) . "\n";
$pdf .= "0000000000 65535 f \n";
for ($i = 1; $i <= $objectId; $i++) {
    $pdf .= str_pad($offsets[$i], 10, '0', STR_PAD_LEFT) . " 00000 n \n";
}

$pdf .= "trailer\n<< /Size " . ($objectId + 1) . " /Root {$catalogId} 0 R >>\nstartxref\n{$xrefOffset}\n%%EOF";

$outputName = pathinfo($file['name'], PATHINFO_FILENAME) . '.pdf';
header('Content-Type: application/pdf');
header('Content-Disposition: attachment; filename="' . $outputName . '"');
header('Content-Length: ' . strlen($pdf));
echo $pdf;
exit;
