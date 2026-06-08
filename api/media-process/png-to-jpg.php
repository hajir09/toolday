<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['file'])) {
    echo json_encode(['status' => 'error', 'message' => 'Upload file terlebih dahulu.']);
    exit;
}

$file = $_FILES['file'];
$tmpPath = $file['tmp_name'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

if ($ext !== 'png') {
    echo json_encode(['status' => 'error', 'message' => 'Format harus PNG.']);
    exit;
}

$image = @imagecreatefrompng($tmpPath);
if (!$image) {
    echo json_encode(['status' => 'error', 'message' => 'Gagal membaca file gambar.']);
    exit;
}

// Create white background for transparency replacement
$width = imagesx($image);
$height = imagesy($image);
$bg = imagecreatetruecolor($width, $height);
$white = imagecolorallocate($bg, 255, 255, 255);
imagefill($bg, 0, 0, $white);
imagecopy($bg, $image, 0, 0, 0, 0, $width, $height);

// Set JPEG quality
$quality = isset($_POST['quality']) ? intval($_POST['quality']) : 90;
$quality = max(10, min(100, $quality));

header('Content-Type: image/jpeg');
header('Content-Disposition: attachment; filename="' . pathinfo($file['name'], PATHINFO_FILENAME) . '.jpg"');
imagejpeg($bg, null, $quality);
imagedestroy($image);
imagedestroy($bg);
exit;
