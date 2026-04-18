import { SHOP_CONFIG } from '../../data/products';

const API = SHOP_CONFIG.apiBase;

export async function fetchAllOrders() {
  const res = await fetch(`${API}/get_orders.php?all=1`);
  return res.json();
}

export async function fetchOrdersByPhone(phone) {
  const res = await fetch(`${API}/get_orders.php?phone=${encodeURIComponent(phone)}`);
  return res.json();
}

export async function createOrder(orderData) {
  const res = await fetch(`${API}/orders.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  });
  return res.json();
}

export async function updateOrderStatus(orderId, status) {
  const res = await fetch(`${API}/update_order.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id: orderId, status })
  });
  return res.json();
}

export async function adminLogin(username, password) {
  const res = await fetch(`${API}/admin_login.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  return res.json();
}