// ===== LOGIN / ROLE PICKER PAGE =====

import { appState } from '../utils/state.js';
import { router } from '../utils/router.js';
import { showNotification } from '../utils/ui.js';

export function renderLogin(params = {}) {
    const preselectedRole = params.role || '';
    
    return `
        <div class="page" style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #10b981 0%, #3b82f6 100%);">
            <div class="card" style="max-width: 450px; width: 100%; margin: 2rem;">
                <div class="text-center mb-lg">
                    <h1 style="font-size: 2rem; font-weight: 800; color: var(--primary); margin-bottom: 0.5rem;">
                        🌾 AgriConnect
                    </h1>
                    <p style="color: var(--gray-600); font-size: 0.875rem;">
                        Prototype Mode — Enter any credentials or use <strong>demo/demo</strong>
                    </p>
                </div>
                
                <form id="loginForm">
                    <div class="form-group">
                        <label class="form-label">Select Role</label>
                        <select class="form-select" id="role" required>
                            <option value="">Choose your role...</option>
                            <option value="farmer" ${preselectedRole === 'farmer' ? 'selected' : ''}>👨‍🌾 Farmer</option>
                            <option value="vendor" ${preselectedRole === 'vendor' ? 'selected' : ''}>🏪 Vendor</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Username</label>
                        <input type="text" class="form-input" id="username" placeholder="Enter username" required value="demo">
                        <div class="form-hint">Demo accepts any username</div>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="password" placeholder="Enter password" required value="demo">
                        <div class="form-hint">Demo accepts any password</div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                        🚀 Enter Demo
                    </button>
                </form>
                
                <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--gray-200); text-align: center;">
                    <p style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.5rem;">
                        Quick Start Options:
                    </p>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-sm btn-ghost" onclick="quickLogin('farmer')" style="flex: 1;">
                            👨‍🌾 Farmer
                        </button>
                        <button class="btn btn-sm btn-ghost" onclick="quickLogin('vendor')" style="flex: 1;">
                            🏪 Vendor
                        </button>
                    </div>
                </div>
                
                <div style="margin-top: 1rem; text-align: center;">
                    <button class="btn btn-ghost btn-sm" onclick="window.router.navigate('/')">
                        ← Back to Home
                    </button>
                </div>
            </div>
        </div>
    `;
}

export function initLogin() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const role = document.getElementById('role').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        if (!role || !username || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Mock login - accepts any credentials
        appState.login(username, password, role);
        showNotification(`Welcome! Logging in as ${role}...`, 'success');
        
        // Navigate to appropriate dashboard
        setTimeout(() => {
            router.navigate(role === 'farmer' ? '/farmer-dashboard' : '/vendor-dashboard');
        }, 500);
    });
    
    // Quick login function (exposed globally for demo buttons)
    window.quickLogin = (role) => {
        appState.login('demo', 'demo', role);
        showNotification(`Quick login as ${role}`, 'success');
        setTimeout(() => {
            router.navigate(role === 'farmer' ? '/farmer-dashboard' : '/vendor-dashboard');
        }, 300);
    };
}
