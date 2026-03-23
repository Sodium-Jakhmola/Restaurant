// CHECKOUT SCRIPT — Updated for new luxury UI

let cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];

function calcTotals() {
    const items  = cart.reduce((s, i) => s + (parseInt(i.quantity) || 0), 0);
    const amount = cart.reduce((s, i) => s + (parseFloat(i.price) * (parseInt(i.quantity) || 0)), 0);
    return { items, amount };
}

function renderOrderSummary() {
    cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];
    const listEl    = document.getElementById('co-items-list');
    const subtotalEl = document.getElementById('co-subtotal');
    const totalEl   = document.getElementById('co-total');

    if (!listEl) return;

    const { items, amount } = calcTotals();

    listEl.innerHTML = cart.map(item => `
    <div class="sum-item">
        <span class="item-name">${item.name}</span>
        <span class="item-qty">× ${item.quantity}</span>
        <span class="item-amt">₹${(parseFloat(item.price) * parseInt(item.quantity)).toFixed(0)}</span>
    </div>
    `).join('') || '<p style="font-size:0.8rem;color:var(--text-muted);padding:8px 0;">No items found. <a href="order.html">Browse menu</a></p>';

    if (subtotalEl) subtotalEl.textContent = '₹' + amount.toFixed(0);
    if (totalEl)    totalEl.textContent    = '₹' + amount.toFixed(0);
}

function initCheckoutForm() {
    // Pre-fill table from QR scan
    const storedTable = localStorage.getItem('rvb_table');
    const tableInput  = document.getElementById('table-number');
    if (storedTable && tableInput) tableInput.value = storedTable;

    const form = document.getElementById('checkout-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!cart.length) {
            if (typeof showToast === 'function') showToast('Your cart is empty!');
            return;
        }

        const formData = new FormData(form);
        const { amount } = calcTotals();

        const orderData = {
            items:         cart,
            tableNumber:   formData.get('tableNumber'),
            customerName:  formData.get('customerName'),
            mobileNumber:  formData.get('mobileNumber'),
            paymentMethod: formData.get('paymentMethod'),
            notes:         formData.get('notes'),
            totalAmount:   amount
        };

        // Show loading
        const loading = document.getElementById('loading-overlay');
        const btn     = document.getElementById('confirm-order-btn');
        if (loading) loading.classList.add('show');
        if (btn)     btn.disabled = true;

        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                const order = await response.json();
                localStorage.setItem('rvb_last_order_id', order.orderId);
                localStorage.removeItem('rvb_cart');
                window.location.href = 'order-success.html';
            } else {
                throw new Error('Server error');
            }
        } catch {
            // Offline / demo mode
            const orderId = 'PRC-' + Date.now().toString(36).toUpperCase();
            const orders  = JSON.parse(localStorage.getItem('rvb_orders') || '[]');
            orders.unshift({
                orderId,
                ...orderData,
                status: 'new',
                orderTime: new Date().toISOString()
            });
            localStorage.setItem('rvb_orders', JSON.stringify(orders));
            localStorage.setItem('rvb_last_order_id', orderId);
            localStorage.removeItem('rvb_cart');
            window.location.href = 'order-success.html';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderOrderSummary();
    initCheckoutForm();
});
