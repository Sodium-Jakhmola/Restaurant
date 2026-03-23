// CART SCRIPT — Updated for new luxury cart UI

let cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];

function saveCart() {
    localStorage.setItem('rvb_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
}

function calcTotals() {
    return {
        items: cart.reduce((s, i) => s + (parseInt(i.quantity) || 0), 0),
        amount: cart.reduce((s, i) => s + (parseFloat(i.price) * (parseInt(i.quantity) || 0)), 0)
    };
}

function renderCart() {
    cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];
    const list = document.getElementById('cart-items-list');
    const empty = document.getElementById('cart-empty');
    const summary = document.getElementById('order-summary');
    if (!list) return;

    if (!cart.length) {
        list.innerHTML = '';
        if (empty) empty.style.display = 'block';
        if (summary) summary.style.opacity = '0.5';
        updateSummary();
        return;
    }

    if (empty) empty.style.display = 'none';
    if (summary) summary.style.opacity = '1';

    // Category color map
    const catBg = { 'Thali':'', 'Main Course':'saffron-bg', 'Breads':'maroon-bg', 'Rice & Biryani':'teal-bg', 'South Indian':'green-bg', 'Desserts':'wine-bg', 'Beverages':'teal-bg' };
    const catIcon = { 'Thali':'fas fa-crown', 'Main Course':'fas fa-fire', 'Breads':'fas fa-bread-slice', 'Rice & Biryani':'fas fa-bowl-rice', 'South Indian':'fas fa-egg', 'Desserts':'fas fa-ice-cream', 'Beverages':'fas fa-mug-hot' };

    list.innerHTML = `
    <h2 style="font-size:1.4rem;padding-bottom:16px;border-bottom:1px solid var(--ivory-dark);margin-bottom:0;">${cart.length} Item${cart.length!==1?'s':''} in Your Cart</h2>
    ${cart.map((item, idx) => `
    <div class="cart-item-row" id="cart-row-${idx}">
        <div class="cart-item-img">
            <div class="img-placeholder ${catBg[item.category]||''}">
                <i class="${catIcon[item.category]||'fas fa-utensils'}" style="font-size:1rem;opacity:0.35;"></i>
            </div>
        </div>
        <div class="cart-item-info">
            <div class="item-cat">${item.category || ''}</div>
            <h3>${item.name}</h3>
            <div class="cart-item-price">₹${parseFloat(item.price).toFixed(0)} each</div>
        </div>
        <div class="cart-item-qty">
            <button class="cart-qty-btn" onclick="decreaseQty(${idx})"><i class="fas fa-minus"></i></button>
            <span class="cart-qty-val">${item.quantity}</span>
            <button class="cart-qty-btn" onclick="increaseQty(${idx})"><i class="fas fa-plus"></i></button>
        </div>
        <div class="cart-item-total">₹${(parseFloat(item.price) * parseInt(item.quantity)).toFixed(0)}</div>
        <button class="cart-item-remove" onclick="removeItem(${idx})" title="Remove"><i class="fas fa-times"></i></button>
    </div>
    `).join('')}`;

    updateSummary();
}

function updateSummary() {
    const { items, amount } = calcTotals();
    const sItems    = document.getElementById('summary-items');
    const sSubtotal = document.getElementById('summary-subtotal');
    const sTotal    = document.getElementById('summary-total');
    if (sItems)    sItems.textContent    = items;
    if (sSubtotal) sSubtotal.textContent = '₹' + amount.toFixed(0);
    if (sTotal)    sTotal.textContent    = '₹' + amount.toFixed(0);
}

function increaseQty(idx) {
    cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];
    if (cart[idx]) { cart[idx].quantity = (parseInt(cart[idx].quantity)||0) + 1; saveCart(); renderCart(); }
}

function decreaseQty(idx) {
    cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];
    if (!cart[idx]) return;
    if (parseInt(cart[idx].quantity) > 1) {
        cart[idx].quantity = (parseInt(cart[idx].quantity)||0) - 1;
        saveCart(); renderCart();
    } else {
        removeItem(idx);
    }
}

function removeItem(idx) {
    cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];
    const name = cart[idx]?.name || 'Item';
    cart.splice(idx, 1);
    saveCart(); renderCart();
    if (typeof showToast === 'function') showToast(name + ' removed from cart');
}

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

window.addEventListener('cartUpdated', () => {
    renderCart();
});

window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.removeItem  = removeItem;
