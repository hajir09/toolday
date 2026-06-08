<?php
require_once '../config.php';

$ua = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown';

// Parse User Agent details
$browser = 'Unknown';
$browserVersion = '';
$os = 'Unknown';
$device = 'Desktop';

// Detect Browser
if (preg_match('/Edg\/([0-9.]+)/', $ua, $m)) {
    $browser = 'Microsoft Edge';
    $browserVersion = $m[1];
} elseif (preg_match('/OPR\/([0-9.]+)/', $ua, $m)) {
    $browser = 'Opera';
    $browserVersion = $m[1];
} elseif (preg_match('/Chrome\/([0-9.]+)/', $ua, $m)) {
    $browser = 'Google Chrome';
    $browserVersion = $m[1];
} elseif (preg_match('/Firefox\/([0-9.]+)/', $ua, $m)) {
    $browser = 'Mozilla Firefox';
    $browserVersion = $m[1];
} elseif (preg_match('/Safari\/([0-9.]+)/', $ua, $m) && strpos($ua, 'Chrome') === false) {
    $browser = 'Apple Safari';
    if (preg_match('/Version\/([0-9.]+)/', $ua, $v)) {
        $browserVersion = $v[1];
    }
}

// Detect OS
if (preg_match('/Windows NT ([0-9.]+)/', $ua, $m)) {
    $versions = [
        '10.0' => 'Windows 10/11',
        '6.3' => 'Windows 8.1',
        '6.2' => 'Windows 8',
        '6.1' => 'Windows 7',
    ];
    $os = $versions[$m[1]] ?? 'Windows';
} elseif (preg_match('/Mac OS X ([0-9_]+)/', $ua, $m)) {
    $os = 'macOS ' . str_replace('_', '.', $m[1]);
} elseif (preg_match('/Android ([0-9.]+)/', $ua, $m)) {
    $os = 'Android ' . $m[1];
} elseif (preg_match('/iPhone OS ([0-9_]+)/', $ua, $m)) {
    $os = 'iOS ' . str_replace('_', '.', $m[1]);
} elseif (strpos($ua, 'Linux') !== false) {
    $os = 'Linux';
}

// Detect Device
if (preg_match('/Mobile|Android|iPhone|iPad/', $ua)) {
    $device = preg_match('/iPad|Tablet/', $ua) ? 'Tablet' : 'Mobile';
}

echo json_encode([
    'user_agent' => $ua,
    'browser' => $browser,
    'browser_version' => $browserVersion,
    'os' => $os,
    'device' => $device,
]);
