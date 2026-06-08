<?php
require_once '../config.php';

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Download audio dari platform pihak ketiga membutuhkan binary yt-dlp. Install yt-dlp di server untuk mengaktifkan fitur ini.'
]);
