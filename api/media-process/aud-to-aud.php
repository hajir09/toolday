<?php
require_once '../config.php';

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Konversi format audio membutuhkan FFmpeg yang tidak tersedia. Install FFmpeg di server lalu fitur ini akan aktif otomatis. (sudo apt install ffmpeg)'
]);
