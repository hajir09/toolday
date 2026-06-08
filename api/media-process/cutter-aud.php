<?php
require_once '../config.php';

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Pemotongan audio membutuhkan FFmpeg yang tidak tersedia. Install FFmpeg di server lalu fitur ini akan aktif otomatis. (sudo apt install ffmpeg)'
]);
