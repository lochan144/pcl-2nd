// ===== PROFILE PAGE =====

import { appState } from '../utils/state.js';
import { router } from '../utils/router.js';
import { showNotification, createModal } from '../utils/ui.js';

export function renderProfile() {
    const user = appState.getCurrentUser();
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container" style="max-width: 700px;">
                <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 2rem;">
                    👤 Profile & Settings
                </h1>
                
                <!-- User Info -->
                <div class="card mb-lg">
                    <h2 class="card-title">User Information</h2>
                    <div class="grid grid-cols-2 gap-md">
                        <div>
                            <div class="text-sm text-gray mb-sm">Username</div>
                            <div class="font-semibold">${user.username}</div>
                        </div>
                        <div>
                            <div class="text-sm text-gray mb-sm">Role</div>
                            <div class="font-semibold text-primary">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</div>
                        </div>
                        <div>
                            <div class="text-sm text-gray mb-sm">Login Time</div>
                            <div class="font-semibold">${new Date(user.loginTime).toLocaleString('en-IN')}</div>
                        </div>
                    </div>
                </div>
                
                <!-- Demo Settings -->
                <div class="card mb-lg">
                    <h2 class="card-title">Demo Settings</h2>
                    <div class="grid gap-md">
                        <button class="btn btn-outline" onclick="switchRole()">
                            🔄 Switch Role (${user.role === 'farmer' ? 'Vendor' : 'Farmer'})
                        </button>
                        <button class="btn btn-outline" onclick="resetDemoData()">
                            🔁 Reset Demo Data
                        </button>
                        <button class="btn btn-danger" onclick="logout()">
                            🚪 Logout
                        </button>
                    </div>
                </div>
                
                <!-- Statistics -->
                <div class="card">
                    <h2 class="card-title">Activity Statistics</h2>
                    <div class="grid grid-cols-3">
                        <div class="text-center">
                            <div class="stat-value text-primary">${appState.getOrders().length}</div>
                            <div class="stat-label">Orders</div>
                        </div>
                        <div class="text-center">
                            <div class="stat-value text-secondary">${appState.getCart().length}</div>
                            <div class="stat-label">Cart Items</div>
                        </div>
                        <div class="text-center">
                            <div class="stat-value text-success">${appState.getPosts().length}</div>
                            <div class="stat-label">Posts</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

export function initProfile() {
    window.switchRole = () => {
        const user = appState.getCurrentUser();
        const newRole = user.role === 'farmer' ? 'vendor' : 'farmer';
        
        appState.login(user.username, 'demo', newRole);
        showNotification(`Switched to ${newRole} role`, 'success');
        router.navigate(newRole === 'farmer' ? '/farmer-dashboard' : '/vendor-dashboard');
    };
    
    window.resetDemoData = () => {
        createModal(
            '🔁 Reset Demo Data',
            `
                <p class="mb-lg">Are you sure you want to reset all demo data? This will:</p>
                <ul style="list-style: disc; padding-left: 1.5rem; margin-bottom: 1.5rem; line-height: 2;">
                    <li>Clear your cart</li>
                    <li>Delete all orders</li>
                    <li>Remove custom produce/product listings</li>
                    <li>Clear community posts</li>
                    <li>Reset notifications</li>
                </ul>
                <div style="background: var(--warning-light); padding: 1rem; border-radius: var(--radius-md);">
                    <strong>Note:</strong> This will restore the prototype to its initial state with mock data only.
                </div>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-danger" onclick="confirmReset()">Reset Data</button>
            `
        );
    };
    
    window.confirmReset = () => {
        const user = appState.getCurrentUser();
        appState.resetState();
        appState.login(user.username, 'demo', user.role);
        
        document.querySelector('.modal-overlay').remove();
        showNotification('Demo data has been reset', 'success');
        router.navigate(user.role === 'farmer' ? '/farmer-dashboard' : '/vendor-dashboard');
    };
    
    window.logout = () => {
        appState.logout();
        showNotification('Logged out successfully', 'success');
        router.navigate('/');
    };
}
