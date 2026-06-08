<?php
require_once '../config.php';

// Remove Background: Penghapusan background gambar secara otomatis membutuhkan
// model AI/Machine Learning (seperti U2-Net, rembg) yang tidak tersedia di PHP murni.
// Solusi: membutuhkan Python backend atau API pihak ketiga (remove.bg API).

echo json_encode([
    'status' => 'unsupported',
    'message' => 'Penghapusan background otomatis membutuhkan model AI (Machine Learning) yang tidak tersedia di ekosistem PHP murni. Fitur ini membutuhkan integrasi dengan API remove.bg atau Python backend.'
]);
