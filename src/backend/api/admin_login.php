<?php
// =============================================
// ADMIN LOGIN
// POST /api/admin_login.php
// =============================================

require_once __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'POST method required'], 405);
}

$input = json_decode(file_get_contents('php://input'), true);

if (empty($input['username']) || empty($input['password'])) {
    jsonResponse(['success' => false, 'message' => 'Username and password required'], 400);
}

$db = getDB();

$stmt = $db->prepare("SELECT * FROM admin_users WHERE username = :username");
$stmt->execute([':username' => $input['username']]);
$admin = $stmt->fetch();

if (!$admin) {
    // Auto-create default admin on first attempt
    if ($input['username'] === 'admin' && $input['password'] === 'admin123') {
        $hash = password_hash('admin123', PASSWORD_DEFAULT);
        $db->prepare("INSERT IGNORE INTO admin_users (username, password, name, email) VALUES ('admin', ?, 'Vaakif Admin', 'vakif@gmail.com')")
           ->execute([$hash]);

        jsonResponse([
            'success' => true,
            'admin' => ['id' => 1, 'username' => 'admin', 'name' => 'Vaakif Admin']
        ]);
    }
    jsonResponse(['success' => false, 'message' => 'Invalid credentials'], 401);
}

if (password_verify($input['password'], $admin['password'])) {
    unset($admin['password']);
    jsonResponse(['success' => true, 'admin' => $admin]);
} else {
    // Fallback for plain text password (first time setup)
    if ($input['password'] === 'admin123' && $admin['username'] === 'admin') {
        $hash = password_hash('admin123', PASSWORD_DEFAULT);
        $db->prepare("UPDATE admin_users SET password = ? WHERE username = 'admin'")->execute([$hash]);
        unset($admin['password']);
        jsonResponse(['success' => true, 'admin' => $admin]);
    }
    jsonResponse(['success' => false, 'message' => 'Invalid credentials'], 401);
}
?>