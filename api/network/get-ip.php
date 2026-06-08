<?php
require_once '../config.php';

// Get the real client IP
$ip = '';
if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
    $ip = $_SERVER['HTTP_CLIENT_IP'];
} elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    $ip = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0];
} else {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
}
$ip = trim($ip);

// Fetch geolocation from free API
$geo = [
    'ip' => $ip,
    'country' => '',
    'city' => '',
    'region' => '',
    'isp' => '',
    'timezone' => '',
    'lat' => '',
    'lon' => '',
];

$geoUrl = "http://ip-api.com/json/{$ip}?fields=status,message,country,regionName,city,timezone,isp,lat,lon,query";
$ch = curl_init($geoUrl);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 5,
    CURLOPT_CONNECTTIMEOUT => 3,
]);
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response && $httpCode === 200) {
    $data = json_decode($response, true);
    if ($data && isset($data['status']) && $data['status'] === 'success') {
        $geo['ip'] = $data['query'] ?? $ip;
        $geo['country'] = $data['country'] ?? '';
        $geo['city'] = $data['city'] ?? '';
        $geo['region'] = $data['regionName'] ?? '';
        $geo['isp'] = $data['isp'] ?? '';
        $geo['timezone'] = $data['timezone'] ?? '';
        $geo['lat'] = $data['lat'] ?? '';
        $geo['lon'] = $data['lon'] ?? '';
    }
}

echo json_encode($geo);
