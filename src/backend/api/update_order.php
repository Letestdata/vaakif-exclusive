<?php
// =============================================
// UPDATE ORDER STATUS
// POST /api/update_order.php
// =============================================

require_once __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'POST method required'], 405);
}

$input = json_decode(file_get_contents('php://input'), true);

if (empty($input['order_id']) || empty($input['status'])) {
    jsonResponse(['success' => false, 'message' => 'order_id and status required'], 400);
}

$validStatuses = ['Pending', 'Confirmed', 'Delivered', 'Cancelled'];
if (!in_array($input['status'], $validStatuses)) {
    jsonResponse(['success' => false, 'message' => 'Invalid status'], 400);
}

$db = getDB();

$stmt = $db->prepare("UPDATE orders_collection SET status = :status WHERE order_id = :order_id");
$stmt->execute([
    ':status'   => $input['status'],
    ':order_id' => $input['order_id']
]);

if ($stmt->rowCount() > 0) {
    jsonResponse(['success' => true, 'message' => 'Status updated']);
} else {
    jsonResponse(['success' => false, 'message' => 'Order not found'], 404);
}
?>