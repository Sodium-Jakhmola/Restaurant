// ADMIN DASHBOARD & LOGIN SCRIPT — Luxury UI Enhanced with Analytics

let orders = [];
let revenueChart = null;
let itemsChart = null;
let currentFilter = 'today';
let analyticsData = {
    totalOrders: 0,
    todayRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0,
    popularItems: {},
    hourlyStats: {}
};

const CHART_COLORS = {
    gold: '#C4922A',
    amber: '#F59E0B',
    maroon: '#7A1F2E',
    green: '#2A5C45',
    teal: '#1F5C5C'
};

// Authentication & View Switching
function checkAuthAndInit() {
    const loginSec = document.getElementById('login-section');
    const dashSec = document.getElementById('dashboard-section');
    
    if (localStorage.getItem('rvb_admin_auth') === 'true') {
        if (loginSec) loginSec.style.display = 'none';
        if (dashSec) dashSec.style.display = 'block';
        loadOrders();
        initDashboardEvents();
    } else {
        if (loginSec) loginSec.style.display = 'flex';
        if (dashSec) dashSec.style.display = 'none';
        initLoginEvents();
    }
}

function initLoginEvents() {
    const loginForm = document.getElementById('admin-login-form');
    const loginError = document.getElementById('login-error');
    if (!loginForm) return;

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value.trim();
        const pass = document.getElementById('password').value.trim();
        const btn = loginForm.querySelector('button[type="submit"]');

        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';

        setTimeout(() => {
            if (user === 'admin' && pass === 'admin123') {
                localStorage.setItem('rvb_admin_auth', 'true');
                checkAuthAndInit(); // Switch view
            } else {
                if (loginError) loginError.classList.add('show');
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
                
                // Shake animation
                loginForm.style.transition = 'transform 0.1s';
                loginForm.style.transform = 'translateX(10px)';
                setTimeout(() => loginForm.style.transform = 'translateX(-10px)', 100);
                setTimeout(() => loginForm.style.transform = 'translateX(10px)', 200);
                setTimeout(() => loginForm.style.transform = 'translateX(0)', 300);
            }
        }, 800);
    });
}

function initDashboardEvents() {
    document.getElementById('refresh-btn')?.addEventListener('click', loadOrders);
    
    document.getElementById('logout-btn')?.addEventListener('click', () => {
        localStorage.removeItem('rvb_admin_auth');
        checkAuthAndInit(); // Switch to login view
    });
    
    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            updateCharts();
        });
    });
    
    document.getElementById('generate-all-qr')?.addEventListener('click', () => {
        const count = parseInt(document.getElementById('table-count').value) || 10;
        const grid = document.getElementById('qr-grid');
        const baseUrl = window.location.origin + window.location.pathname.replace('admin.html', '') + 'order.html?table=';
        
        grid.innerHTML = '';
        for (let i = 1; i <= count; i++) {
            const wrap = document.createElement('div');
            wrap.style.background = '#fff';
            wrap.style.padding = '20px';
            wrap.style.border = '1px solid var(--ivory-dark)';
            wrap.style.borderRadius = '8px';
            wrap.style.textAlign = 'center';
            wrap.style.boxShadow = 'var(--shadow-sm)';
            
            const qrDiv = document.createElement('div');
            qrDiv.id = `qr-${i}`;
            qrDiv.style.margin = '0 auto 16px auto';
            qrDiv.style.width = '150px';
            
            const lbl = document.createElement('div');
            lbl.style.fontFamily = "'Cormorant Garamond', serif";
            lbl.style.fontSize = '1.2rem';
            lbl.style.fontWeight = '600';
            lbl.style.color = 'var(--charcoal)';
            lbl.style.marginBottom = '12px';
            lbl.textContent = `Table ${i}`;
            
            const btn = document.createElement('button');
            btn.className = 'action-btn-sm';
            btn.innerHTML = '<i class="fas fa-download"></i> Download';
            btn.onclick = () => {
                const cvs = qrDiv.querySelector('canvas');
                if (cvs) {
                    const a = document.createElement('a');
                    a.download = `Principe-Table-${i}-QR.png`;
                    a.href = cvs.toDataURL('image/png');
                    a.click();
                }
            };
            
            wrap.appendChild(qrDiv);
            wrap.appendChild(lbl);
            wrap.appendChild(btn);
            grid.appendChild(wrap);
            
            new QRCode(qrDiv, {
                text: baseUrl + i,
                width: 150, height: 150,
                colorDark: '#1C1917', colorLight: '#ffffff'
            });
        }
    });
}

// Data loading and UI
function updateAnalytics() {
    // Calculate analytics from orders
    const today = new Date().toDateString();
    const todayOrders = orders.filter(o => new Date(o.timestamp).toDateString() === today);
    
    analyticsData.totalOrders = orders.length;
    analyticsData.todayRevenue = todayOrders.reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);
    analyticsData.pendingOrders = orders.filter(o => o.status === 'pending').length;
    analyticsData.completedOrders = orders.filter(o => o.status === 'completed').length;
    
    // Popular items
    analyticsData.popularItems = {};
    orders.forEach(order => {
        if (order.items) {
            order.items.forEach(item => {
                const name = item.name || item.id;
                analyticsData.popularItems[name] = (analyticsData.popularItems[name] || 0) + (parseInt(item.quantity) || 1);
            });
        }
    });
    
    // Update UI
    document.getElementById('total-orders').textContent = analyticsData.totalOrders;
    document.getElementById('pending-orders').textContent = analyticsData.pendingOrders;
    document.getElementById('completed-orders').textContent = analyticsData.completedOrders;
    document.getElementById('today-revenue').textContent = '₹' + analyticsData.todayRevenue.toFixed(0);
}

function loadOrders() {
    orders = JSON.parse(localStorage.getItem('rvb_orders') || '[]');
    orders.sort((a,b) => new Date(b.orderTime) - new Date(a.orderTime));
    
    updateStats();
    updateCharts();
    renderTable();
}

function updateStats() {
    updateAnalytics(); // Use the enhanced analytics function
    const total = orders.length;
    const pending = orders.filter(o => o.status === 'new' || o.status === 'preparing').length;
    const completed = orders.filter(o => o.status === 'ready' || o.status === 'completed').length;
    
    const today = new Date().toDateString();
    const todayOrders = orders.filter(o => new Date(o.orderTime).toDateString() === today);
    const rev = todayOrders.reduce((sum, o) => sum + (parseFloat(o.totalAmount) || 0), 0);

    const totEl = document.getElementById('total-orders');
    const penEl = document.getElementById('pending-orders');
    const comEl = document.getElementById('completed-orders');
    const revEl = document.getElementById('today-revenue');
    
    if(totEl) totEl.textContent = total;
    if(penEl) penEl.textContent = pending;
    if(comEl) comEl.textContent = completed;
    if(revEl) revEl.textContent = '₹' + rev.toFixed(0);
}

// Local Delivery Optimization for Vasundhara
function isVasundharaAddress(address) {
    const vasundharaKeywords = [
        'vasundhara', 'sector 3', 'sector 4', 'sector 5', 'sector 6', 'sector 7', 'sector 8',
        'sector 9', 'sector 10', 'sector 11', 'sector 12', 'sector 13', 'sector 14',
        'sector 15', 'sector 16', 'sector 17', 'sector 18', 'sector 19', 'sector 20',
        'ghaziabad', 'up', 'uttar pradesh', '201012', '201013', '201014', '201015', '201016'
    ];
    
    const addressLower = (address || '').toLowerCase();
    return vasundharaKeywords.some(keyword => addressLower.includes(keyword));
}

function calculateDeliveryFee(address, orderTotal) {
    // Free delivery for orders above ₹500 within Vasundhara
    if (orderTotal >= 500 && isVasundharaAddress(address)) {
        return 0;
    }
    
    // Standard delivery fees
    if (isVasundharaAddress(address)) {
        return orderTotal >= 300 ? 20 : 30; // Within Vasundhara
    } else {
        return orderTotal >= 300 ? 50 : 80; // Outside Vasundhara (higher fee)
    }
}

function getEstimatedDeliveryTime(address) {
    if (isVasundharaAddress(address)) {
        return '30-45 minutes';
    } else {
        return '60-90 minutes';
    }
}

function renderTable() {
    const tbody = document.getElementById('orders-tbody');
    const empty = document.getElementById('empty-orders');
    if (!tbody || !empty) return;
    
    if (!orders.length) {
        tbody.innerHTML = '';
        empty.style.display = 'block';
        return;
    }
    
    empty.style.display = 'none';
    
    tbody.innerHTML = orders.map(o => {
        const d = new Date(o.orderTime);
        const timeStr = d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
        const dateStr = d.toLocaleDateString('en-IN', { day:'2-digit', month:'short' });
        
        const itemsList = o.items.map(i => `${i.name} (x${i.quantity})`).join('<br>');
        
        let statusBadge = '';
        if (o.status === 'new') statusBadge = '<span class="status-badge new">New</span>';
        else if (o.status === 'preparing') statusBadge = '<span class="status-badge prep">Preparing</span>';
        else if (o.status === 'ready') statusBadge = '<span class="status-badge prep">Ready</span>';
        else statusBadge = '<span class="status-badge ready">Completed</span>';

        return `
        <tr>
            <td style="font-weight:600;">${o.orderId}</td>
            <td>${o.customerName || 'Guest'}</td>
            <td>${o.mobileNumber || '-'}</td>
            <td>${o.tableNumber || '-'}</td>
            <td style="font-size:0.75rem;">${itemsList}</td>
            <td style="font-weight:600;">₹${o.totalAmount}</td>
            <td style="text-transform:capitalize;">${o.paymentMethod || '-'}</td>
            <td style="font-size:0.75rem;">${dateStr}<br>${timeStr}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="action-btn-sm" onclick="markComplete('${o.orderId}')" ${o.status==='completed'?'disabled':''} style="opacity:${o.status==='completed'?0.5:1}">
                    <i class="fas fa-check"></i>
                </button>
            </td>
        </tr>`;
    }).join('');
}

window.markComplete = function(id) {
    const idx = orders.findIndex(o => o.orderId === id);
    if (idx > -1) {
        orders[idx].status = 'completed';
        localStorage.setItem('rvb_orders', JSON.stringify(orders));
        loadOrders();
    }
};

function updateCharts() {
    const now = new Date();
    let filtered = orders;
    
    if (currentFilter === 'today') {
        filtered = orders.filter(o => new Date(o.orderTime).toDateString() === now.toDateString());
    } else if (currentFilter === 'week') {
        const weekAgo = new Date(now.getTime() - 7*24*3600*1000);
        filtered = orders.filter(o => new Date(o.orderTime) >= weekAgo);
    } else if (currentFilter === 'month') {
        const monthAgo = new Date(now.getTime() - 30*24*3600*1000);
        filtered = orders.filter(o => new Date(o.orderTime) >= monthAgo);
    }
    
    Chart.defaults.color = '#7A7570';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // Revenue Chart
    const revCtx = document.getElementById('revenue-chart');
    if (revCtx) {
        if (revenueChart) revenueChart.destroy();
        
        let labels = [];
        let data = [];
        
        if (currentFilter === 'today') {
            labels = ['Morning', 'Afternoon', 'Evening', 'Night'];
            data = [0,0,0,0];
            filtered.forEach(o => {
                const hour = new Date(o.orderTime).getHours();
                if(hour >= 6 && hour < 12) data[0] += parseFloat(o.totalAmount);
                else if(hour >= 12 && hour < 16) data[1] += parseFloat(o.totalAmount);
                else if(hour >= 16 && hour < 20) data[2] += parseFloat(o.totalAmount);
                else data[3] += parseFloat(o.totalAmount);
            });
        } else {
            const days = currentFilter === 'week' ? 7 : 14; 
            for (let i=days-1; i>=0; i--) {
                const d = new Date(now.getTime() - i*24*3600*1000);
                labels.push(d.toLocaleDateString('en-IN', {weekday:'short'}));
                const dayTotal = filtered.filter(o => new Date(o.orderTime).toDateString() === d.toDateString())
                                         .reduce((s, o) => s + (parseFloat(o.totalAmount) || 0), 0);
                data.push(dayTotal);
            }
        }
        
        revenueChart = new Chart(revCtx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Revenue (₹)',
                    data: data,
                    backgroundColor: CHART_COLORS.gold,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false } },
                    y: { grid: { color: 'rgba(28,25,23,0.05)' }, beginAtZero: true }
                }
            }
        });
    }

    // Items Chart
    const itmCtx = document.getElementById('items-chart');
    if (itmCtx) {
        if (itemsChart) itemsChart.destroy();
        
        const counts = {};
        filtered.forEach(o => { o.items.forEach(i => { counts[i.name] = (counts[i.name]||0) + parseInt(i.quantity); }); });
        
        const sorted = Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,5);
        if(!sorted.length) sorted.push(['No Data', 1]);
        
        itemsChart = new Chart(itmCtx, {
            type: 'doughnut',
            data: {
                labels: sorted.map(s => s[0]),
                datasets: [{
                    data: sorted.map(s => s[1]),
                    backgroundColor: [CHART_COLORS.gold, CHART_COLORS.maroon, CHART_COLORS.teal, CHART_COLORS.amber, CHART_COLORS.green],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { position: 'right', labels: { boxWidth: 12, usePointStyle: true } }
                }
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    checkAuthAndInit();
});
