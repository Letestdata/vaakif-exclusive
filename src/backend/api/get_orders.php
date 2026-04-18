<?php
// =============================================
// GET ORDERS
// GET /api/get_orders.php?phone=xxx  — customer orders
// GET /api/get_orders.php?all=1      — all orders (admin)
// GET /api/get_orders.php?id=xxx     — single order
// =============================================

require_once __DIR__ . '/../config.php';

$db = getDB();

if (isset($_GET['id'])) {
    $stmt = $db->prepare("SELECT * FROM orders_collection WHERE order_id = :id");
    $stmt->execute([':id' => $_GET['id']]);
    $order = $stmt->fetch();
    if ($order) {
        jsonResponse(['success' => true, 'order' => $order]);
    } else {
        jsonResponse(['success' => false, 'message' => 'Order not found'], 404);
    }
}
elseif (isset($_GET['phone'])) {
    $stmt = $db->prepare("SELECT * FROM orders_collection WHERE customer_phone = :phone ORDER BY created_at DESC");
    $stmt->execute([':phone' => $_GET['phone']]);
    $orders = $stmt->fetchAll();
    jsonResponse(['success' => true, 'orders' => $orders]);
}
elseif (isset($_GET['all'])) {
    $stmt = $db->query("SELECT * FROM orders_collection ORDER BY created_at DESC");
    $orders = $stmt->fetchAll();
    jsonResponse(['success' => true, 'orders' => $orders]);
}
else {
    jsonResponse(['success' => false, 'message' => 'Provide phone, id, or all parameter'], 400);
}
?>