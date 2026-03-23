import os
from __future__ import annotations
from typing import Any
from flask import Flask, request, jsonify, send_from_directory  # type: ignore[import]
from flask_cors import CORS  # type: ignore[import]
import json
import os
import time
from datetime import datetime
from flask import send_from_directory

app = Flask(
    __name__,
    template_folder="../HTML",
    static_folder="../CSS"
)
CORS(app)

# Absolute path to the photos folder (sibling of raja-bhojnalaya)
PHOTOS_FOLDER = os.path.join(os.path.dirname(__file__), '..', '..', 'photos')

DB_FILE = os.path.join(os.path.dirname(__file__), 'orders.json')

# Menu items data (Matching the latest menu structure)
# Note: Usually these would be in a DB, but keeping them here for parity with Node server
menu_items = [
    # Thali
    {"id": "thali-1", "name": "Special Thali", "price": 300, "category": "Thalis"},
    {"id": "thali-2", "name": "Mini Thali", "price": 230, "category": "Thalis"},
    {"id": "thali-3", "name": "Ghar Ki Thali", "price": 200, "category": "Thalis"}
    # ... In a real app, I'd bring all items here, but usually the frontend uses its own JS array for the menu
]

def init_db():
    if not os.path.exists(DB_FILE):
        with open(DB_FILE, 'w', encoding='utf-8') as f:
            json.dump({"orders": []}, f, indent=2)

def read_orders() -> dict[str, Any]:
    init_db()
    try:
        with open(DB_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)  # type: ignore[no-any-return]
    except Exception:
        return {"orders": []}

def write_orders(data):
    with open(DB_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)

@app.route('/api/menu', methods=['GET'])
def get_menu():
    # In this specific project, the frontend seems to use the JS array mostly, 
    # but we provide this for API consistency.
    return jsonify(menu_items)

@app.route('/api/orders', methods=['GET'])
def get_orders():
    data = read_orders()
    return jsonify(data.get('orders', []))

@app.route('/api/orders/<order_id>', methods=['GET'])
def get_order(order_id):
    data = read_orders()
    order = next((o for o in data['orders'] if o['orderId'] == order_id), None)
    if order:
        return jsonify(order)
    return jsonify({"error": "Order not found"}), 404

@app.route('/api/orders', methods=['POST'])
def create_order():
    request_data = request.json
    items = request_data.get('items')
    table_number = request_data.get('tableNumber')
    customer_name = request_data.get('customerName')
    mobile_number = request_data.get('mobileNumber')
    payment_method = request_data.get('paymentMethod')
    total_amount = request_data.get('totalAmount')

    if not all([items, table_number, customer_name, mobile_number, payment_method]):
        return jsonify({"error": "Missing required fields"}), 400

    order = {
        "orderId": f"RVB-{int(time.time()):X}",
        "items": items,
        "tableNumber": table_number,
        "customerName": customer_name,
        "mobileNumber": mobile_number,
        "paymentMethod": payment_method,
        "totalAmount": total_amount,
        "status": "pending",
        "orderTime": datetime.now().isoformat()
    }

    data = read_orders()
    data['orders'].insert(0, order)
    write_orders(data)

    return jsonify(order), 201

@app.route('/api/orders/<order_id>', methods=['PATCH'])
def update_order_status(order_id):
    status = request.json.get('status')
    data = read_orders()
    for order in data['orders']:
        if order['orderId'] == order_id:
            order['status'] = status
            write_orders(data)
            return jsonify(order)
    
    return jsonify({"error": "Order not found"}), 404

# Admin login
ADMIN_CREDENTIALS = {
    "username": "admin",
    "password": "admin123"
}

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    auth = request.json
    username = auth.get('username')
    password = auth.get('password')

    if username == ADMIN_CREDENTIALS['username'] and password == ADMIN_CREDENTIALS['password']:
        return jsonify({"success": True, "token": f"admin-token-{int(time.time())}"})
    return jsonify({"success": False, "error": "Invalid credentials"}), 401

# Serve Photos folder (located outside raja-bhojnalaya)
@app.route('/photos/<path:path>')
def serve_photos(path):
    return send_from_directory(PHOTOS_FOLDER, path)

# Serve Static Files
@app.route('/')
def serve_index():
    return send_from_directory('../HTML', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    # Try serving from root first
    if os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    # Then try HTML folder
    html_path = os.path.join(app.static_folder, 'HTML', path)
    if os.path.exists(html_path):
        return send_from_directory(os.path.join(app.static_folder, 'HTML'), path)
    # Try adding .html extension
    if os.path.exists(os.path.join(app.static_folder, f"{path}.html")):
        return send_from_directory(app.static_folder, f"{path}.html")
    if os.path.exists(os.path.join(app.static_folder, 'HTML', f"{path}.html")):
        return send_from_directory(os.path.join(app.static_folder, 'HTML'), f"{path}.html")
    
    return "File not found", 404

import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 10000))
    print(f"Running on port {port}")
    init_db()
    app.run(host="0.0.0.0", port=port)
