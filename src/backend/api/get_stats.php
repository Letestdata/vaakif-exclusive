<?php
// =============================================
// GET DASHBOARD STATS
// GET /api/get_stats.php
// =============================================

require_once __DIR__ . '/../config.php';

$db = getDB();

$total = $db->query("SELECT COUNT(*) as c FROM orders_collection")->fetch()['c'];
$revenue = $db->query("SELECT COALESCE(SUM(total), 0) as r FROM orders_collection WHERE status != 'Cancelled'")->fetch()['r'];
$pending = $db->query("SELECT COUNT(*) as c FROM orders_collection WHERE status = 'Pending'")->fetch()['c'];
$delivered = $db->query("SELECT COUNT(*) as c FROM orders_collection WHERE status = 'Delivered'")->fetch()['c'];

jsonResponse([
    'success' => true,
    'stats' => [
        'total_orders' => (int)$total,
        'revenue' => (float)$revenue,
        'pending' => (int)$pending,
        'delivered' => (int)$delivered
    ]
]);
?>