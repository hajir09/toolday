<?php
require_once '../config.php';

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Ekstraksi audio dari video membutuhkan FFmpeg yang tidak tersedia. Install FFmpeg di server lalu fitur ini akan aktif otomatis. (sudo apt install ffmpeg)'
]);
