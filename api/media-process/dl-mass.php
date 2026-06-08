<?php
require_once '../config.php';

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Download video massal dari platform pihak ketiga membutuhkan binary yt-dlp/youtube-dl. Install yt-dlp di server untuk mengaktifkan fitur ini.'
]);
