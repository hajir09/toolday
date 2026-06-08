<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['file'])) {
    echo json_encode(['status' => 'error', 'message' => 'Upload file terlebih dahulu.']);
    exit;
}

$file = $_FILES['file'];
$tmpPath = $file['tmp_name'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

if (!in_array($ext, ['jpg', 'jpeg'])) {
    echo json_encode(['status' => 'error', 'message' => 'Format harus JPG/JPEG.']);
    exit;
}

$image = @imagecreatefromjpeg($tmpPath);
if (!$image) {
    echo json_encode(['status' => 'error', 'message' => 'Gagal membaca file gambar.']);
    exit;
}

// Preserve transparency
imagesavealpha($image, true);

// Output as PNG
header('Content-Type: image/png');
header('Content-Disposition: attachment; filename="' . pathinfo($file['name'], PATHINFO_FILENAME) . '.png"');
imagepng($image);
imagedestroy($image);
exit;
