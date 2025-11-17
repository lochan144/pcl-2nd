// ===== NAVIGATION COMPONENT =====

import { appState } from '../utils/state.js';
import { router } from '../utils/router.js';

export function renderNavbar() {
    const user = appState.getCurrentUser();
    const cartCount = appState.getCart().length;
    const unreadCount = appState.getUnreadCount();
    
    if (!user) {
        return `
            <nav class="navbar">
                <div class="navbar-content">
                    <a href="#/" class="navbar-brand">
                        🌾 AgriConnect
                    </a>
                    <ul class="navbar-menu">
                        <li><a href="#/login">Login</a></li>
                    </ul>
                </div>
            </nav>
        `;
    }
    
    const isFarmer = user.role === 'farmer';
    
    return `
        <nav class="navbar">
            <div class="navbar-content">
                <a href="#/${isFarmer ? 'farmer-dashboard' : 'vendor-dashboard'}" class="navbar-brand">
                    🌾 AgriConnect
                </a>
                
                <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">☰</button>
                
                <ul class="navbar-menu" id="navbarMenu">
                    <li><a href="#/${isFarmer ? 'farmer-dashboard' : 'vendor-dashboard'}" class="${isActive(isFarmer ? 'farmer-dashboard' : 'vendor-dashboard')}">
                        🏠 Dashboard
                    </a></li>
                    <li><a href="#/marketplace" class="${isActive('marketplace')}">
                        🛒 Marketplace
                    </a></li>
                    <li><a href="#/community" class="${isActive('community')}">
                        💬 Community
                    </a></li>
                    <li><a href="#/orders" class="${isActive('orders')}">
                        📦 Orders
                    </a></li>
                    <li><a href="#/cart" class="${isActive('cart')}">
                        🛒 Cart ${cartCount > 0 ? `<span class="nav-badge">${cartCount}</span>` : ''}
                    </a></li>
                    <li><a href="#/notifications" class="${isActive('notifications')}">
                        🔔 ${unreadCount > 0 ? `<span class="nav-badge">${unreadCount}</span>` : ''}
                    </a></li>
                    <li><a href="#/profile" class="${isActive('profile')}">
                        👤 Profile
                    </a></li>
                </ul>
            </div>
        </nav>
    `;
}

function isActive(route) {
    const currentRoute = router.getCurrentRoute();
    return currentRoute && currentRoute.includes(route) ? 'active' : '';
}

export function initNavbar() {
    window.toggleMobileMenu = () => {
        const menu = document.getElementById('navbarMenu');
        if (menu) {
            menu.classList.toggle('mobile-open');
        }
    };
}
