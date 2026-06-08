<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['file'])) {
    echo json_encode(['status' => 'error', 'message' => 'Upload file terlebih dahulu.']);
    exit;
}

$file = $_FILES['file'];
$tmpPath = $file['tmp_name'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$targetFormat = isset($_POST['format']) ? strtolower($_POST['format']) : 'png';

// Create image resource based on input format
$image = null;
switch ($ext) {
    case 'jpg':
    case 'jpeg':
        $image = @imagecreatefromjpeg($tmpPath);
        break;
    case 'png':
        $image = @imagecreatefrompng($tmpPath);
        break;
    case 'webp':
        $image = @imagecreatefromwebp($tmpPath);
        break;
    case 'gif':
        $image = @imagecreatefromgif($tmpPath);
        break;
    case 'bmp':
        $image = @imagecreatefrombmp($tmpPath);
        break;
    default:
        echo json_encode(['status' => 'error', 'message' => 'Format input tidak didukung.']);
        exit;
}

if (!$image) {
    echo json_encode(['status' => 'error', 'message' => 'Gagal membaca file gambar.']);
    exit;
}

$baseName = pathinfo($file['name'], PATHINFO_FILENAME);
$quality = isset($_POST['quality']) ? intval($_POST['quality']) : 90;

// Output based on target format
switch ($targetFormat) {
    case 'png':
        header('Content-Type: image/png');
        header("Content-Disposition: attachment; filename=\"{$baseName}.png\"");
        imagesavealpha($image, true);
        imagepng($image);
        break;
    case 'jpg':
    case 'jpeg':
        $w = imagesx($image); $h = imagesy($image);
        $bg = imagecreatetruecolor($w, $h);
        $white = imagecolorallocate($bg, 255, 255, 255);
        imagefill($bg, 0, 0, $white);
        imagecopy($bg, $image, 0, 0, 0, 0, $w, $h);
        header('Content-Type: image/jpeg');
        header("Content-Disposition: attachment; filename=\"{$baseName}.jpg\"");
        imagejpeg($bg, null, $quality);
        imagedestroy($bg);
        break;
    case 'webp':
        header('Content-Type: image/webp');
        header("Content-Disposition: attachment; filename=\"{$baseName}.webp\"");
        imagewebp($image, null, $quality);
        break;
    case 'gif':
        header('Content-Type: image/gif');
        header("Content-Disposition: attachment; filename=\"{$baseName}.gif\"");
        imagegif($image);
        break;
    default:
        echo json_encode(['status' => 'error', 'message' => 'Format output tidak didukung.']);
        imagedestroy($image);
        exit;
}

imagedestroy($image);
exit;
