<?php

$json_data = file_get_contents('php://input');
$new_toast_data = json_decode($json_data, true);

if (empty($new_toast_data) || !isset($new_toast_data['timestamp'])) {
    header('Content-Type: application/json');
    echo json_encode(['status' => 'error', 'message' => 'Invalid data']);
    exit;
}

$file = 'toasts.json';
$current_data_json = @file_get_contents($file);

if ($current_data_json === false) {
    $toast_list = [];
} else {
    $toast_list = json_decode($current_data_json, true);
}

$toast_list[] = $new_toast_data;

file_put_contents($file, json_encode($toast_list, JSON_PRETTY_PRINT));

header('Content-Type: application/json');
echo json_encode(['status' => 'success']);
?>