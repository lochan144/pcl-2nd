// ===== MAIN APPLICATION ENTRY POINT =====

import { router } from './utils/router.js';
import { appState } from './utils/state.js';
import { renderNavbar, initNavbar } from './components/Navbar.js';
import { renderLanding } from './pages/Landing.js';
import { renderLogin, initLogin } from './pages/Login.js';
import { renderFarmerDashboard, initFarmerDashboard } from './pages/FarmerDashboard.js';
import { renderVendorDashboard, initVendorDashboard } from './pages/VendorDashboard.js';
import { renderMarketplace, initMarketplace } from './pages/Marketplace.js';
import { renderCommunityHub, initCommunityHub } from './pages/CommunityHub.js';
import { renderCart, initCart } from './pages/Cart.js';
import { renderOrders } from './pages/Orders.js';
import { renderNotifications, initNotifications } from './pages/Notifications.js';
import { renderProfile, initProfile } from './pages/Profile.js';

// Make router globally available for onclick handlers
window.router = router;

// Application initialization
function initApp() {
    // Register all routes
    router.register('/', renderPage(renderLanding, null));
    router.register('/login', renderPage(renderLogin, initLogin));
    router.register('/farmer-dashboard', renderPage(renderFarmerDashboard, initFarmerDashboard, true));
    router.register('/vendor-dashboard', renderPage(renderVendorDashboard, initVendorDashboard, true));
    router.register('/marketplace', renderPage(renderMarketplace, initMarketplace, true));
    router.register('/community', renderPage(renderCommunityHub, initCommunityHub, true));
    router.register('/cart', renderPage(renderCart, initCart, true));
    router.register('/orders', renderPage(renderOrders, null, true));
    router.register('/notifications', renderPage(renderNotifications, initNotifications, true));
    router.register('/profile', renderPage(renderProfile, initProfile, true));
    
    // Load initial route
    const hash = window.location.hash.slice(1) || '/';
    router.loadRoute(hash);
}

// Helper function to render page with navigation
function renderPage(pageRenderer, pageInit, requireAuth = false) {
    return (params) => {
        // Check authentication
        if (requireAuth && !appState.isLoggedIn()) {
            router.navigate('/login');
            return;
        }
        
        // Render navigation (if logged in) and page content
        const app = document.getElementById('app');
        const navbarHTML = appState.isLoggedIn() ? renderNavbar() : '';
        const pageHTML = pageRenderer(params);
        
        app.innerHTML = navbarHTML + pageHTML;
        
        // Initialize navbar
        if (appState.isLoggedIn()) {
            initNavbar();
        }
        
        // Initialize page-specific functionality
        if (pageInit) {
            // Use setTimeout to ensure DOM is ready
            setTimeout(() => pageInit(params), 0);
        }
        
        // Scroll to top
        window.scrollTo(0, 0);
    };
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Add some initial demo notifications for better UX
function addDemoNotifications() {
    const notifications = appState.getNotifications();
    if (notifications.length === 0 && appState.isLoggedIn()) {
        const user = appState.getCurrentUser();
        
        if (user.role === 'farmer') {
            appState.addNotification({
                type: 'ai-alert',
                title: 'Weather Alert',
                message: 'Moderate rainfall expected in your region in next 48 hours. Consider adjusting irrigation.'
            });
            appState.addNotification({
                type: 'info',
                title: 'Welcome to AgriConnect',
                message: 'Explore AI-powered insights and connect with the farming community!'
            });
        } else {
            appState.addNotification({
                type: 'info',
                title: 'Welcome to AgriConnect',
                message: 'Start listing your products and reach farmers across India!'
            });
        }
    }
}

// Add demo notifications on first login
setTimeout(() => {
    if (appState.isLoggedIn()) {
        addDemoNotifications();
    }
}, 1000);

// Export for external use if needed
export { router, appState };
