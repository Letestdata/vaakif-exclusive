<?php
// =============================================
// CREATE NEW ORDER
// POST /api/orders.php
// =============================================

require_once __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'POST method required'], 405);
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    jsonResponse(['success' => false, 'message' => 'Invalid JSON input'], 400);
}

$required = ['order_id', 'customer_name', 'customer_phone', 'customer_address', 'items', 'total'];
foreach ($required as $field) {
    if (empty($input[$field])) {
        jsonResponse(['success' => false, 'message' => "Missing field: $field"], 400);
    }
}

$db = getDB();

$stmt = $db->prepare("
    INSERT INTO orders_collection
    (order_id, customer_name, customer_phone, customer_address,
     special_instructions, items, total, order_summary, status)
    VALUES
    (:order_id, :customer_name, :customer_phone, :customer_address,
     :special_instructions, :items, :total, :order_summary, 'Pending')
");

$stmt->execute([
    ':order_id'             => $input['order_id'],
    ':customer_name'        => $input['customer_name'],
    ':customer_phone'       => $input['customer_phone'],
    ':customer_address'     => $input['customer_address'],
    ':special_instructions' => $input['special_instructions'] ?? '',
    ':items'                => is_string($input['items']) ? $input['items'] : json_encode($input['items']),
    ':total'                => $input['total'],
    ':order_summary'        => $input['order_summary'] ?? ''
]);

jsonResponse([
    'success' => true,
    'message' => 'Order created successfully',
    'order_id' => $input['order_id']
]);
?>