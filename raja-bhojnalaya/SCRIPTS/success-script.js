// SUCCESS SCRIPT — Updated for new luxury UI

// Order ID
const storedOrderId = localStorage.getItem('rvb_last_order_id') || localStorage.getItem('lastOrderId') || 'PRC-' + Date.now().toString(36).toUpperCase();
const orderEl = document.getElementById('order-id-display');
if (orderEl) orderEl.textContent = storedOrderId;

// Confetti
const canvas = document.getElementById('confetti-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = ['#C4922A','#D4711A','#F59E0B','#7A1F2E','#2A5C45','#FAF7F2'];
    const particles = [];
    for (let i = 0; i < 120; i++) {
        particles.push({
            x:             Math.random() * canvas.width,
            y:             Math.random() * canvas.height - canvas.height,
            size:          Math.random() * 8 + 4,
            color:         colors[Math.floor(Math.random() * colors.length)],
            speedY:        Math.random() * 3 + 1.5,
            speedX:        Math.random() * 2 - 1,
            rotation:      Math.random() * 360,
            rotationSpeed: Math.random() * 8 - 4,
            opacity:       1
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.y  += p.speedY;
            p.x  += p.speedX;
            p.rotation += p.rotationSpeed;
            if (p.y > canvas.height) { p.y = -20; p.x = Math.random() * canvas.width; p.opacity = 1; }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            ctx.restore();
        });
        requestAnimationFrame(animate);
    }

    setTimeout(animate, 600);

    // Fade out after 6s
    setTimeout(() => {
        const fade = setInterval(() => {
            particles.forEach(p => p.opacity = Math.max(0, p.opacity - 0.02));
            if (particles[0].opacity <= 0) clearInterval(fade);
        }, 80);
    }, 6000);
}
