
// =========================================================================
// 1. DYNAMIC NAVBAR SCROLL EFFECT
// =========================================================================
function initNavbarScroll() {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// =========================================================================
// 2. LIVE OPERATING HOURS LOGIC
// =========================================================================
function checkCafeStatus() {
    const statusBadge = document.getElementById('cafe-status');
    
    if (!statusBadge) return;

    const currentHour = new Date().getHours();
    const openHour = 7;
    const closeHour = 22;

    if (currentHour >= openHour && currentHour < closeHour) {
        statusBadge.textContent = "🟢 Open Now (7 AM - 10 PM)";
        statusBadge.className = "info-badge open";
    } else {
        statusBadge.textContent = "🔴 Closed (Opens at 7 AM)";
        statusBadge.className = "info-badge closed";
    }
}


// =========================================================================
// 3. BUTTON CLICK INTERACTIONS
// =========================================================================
function initButtonInteractions() {
    const orderButton = document.querySelector('.order-now');
    
    if (orderButton) {
        orderButton.addEventListener('click', (event) => {
            event.preventDefault();

            alert("🏎️ Vroom! Firing up the espresso machines...");

            window.location.href = "menu.html";
        });
    }
}

// =========================================================================
// INITIALIZATION MASTER ENGINE
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    checkCafeStatus();
    startRaceCountdown();
    initButtonInteractions();
});