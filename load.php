<?php

$file = 'toasts.json';
header('Content-Type: application/json');

$current_time_sec = time();

$data_json = @file_get_contents($file);

if ($data_json === false || empty($data_json) || $data_json === '[]') {
    echo json_encode([]);
    exit;
}

$all_toasts = json_decode($data_json, true);
if (empty($all_toasts)) {
    echo json_encode([]);
    exit;
}

$toasts_to_send = [];
$toasts_to_keep = [];

foreach ($all_toasts as $toast) {
    if (!isset($toast['shownAt'])) {
        $toasts_to_send[] = $toast;
        $toast['shownAt'] = $current_time_sec;
        $toasts_to_keep[] = $toast;
    } else {
        $time_since_shown = $current_time_sec - $toast['shownAt'];
        
        if ($time_since_shown < 30) {
            $toasts_to_keep[] = $toast;
        }
    }
}

echo json_encode($toasts_to_send);

file_put_contents($file, json_encode($toasts_to_keep, JSON_PRETTY_PRINT));
?>