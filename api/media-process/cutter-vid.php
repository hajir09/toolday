<?php
require_once '../config.php';

// Video Cutter: Pemotongan video membutuhkan binary FFmpeg yang terinstal di server.
// PHP murni tidak mampu melakukan manipulasi format kontainer video.

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Pemotongan video membutuhkan FFmpeg yang tidak tersedia. Install FFmpeg di server lalu fitur ini akan aktif otomatis. (sudo apt install ffmpeg)'
]);
