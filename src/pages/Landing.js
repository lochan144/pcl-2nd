// ===== LANDING PAGE =====

import { router } from '../utils/router.js';

export function renderLanding() {
    return `
        <div class="page">
            <!-- Hero Section -->
            <section style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 4rem 1rem; text-align: center;">
                <div class="container">
                    <h1 style="font-size: 3rem; font-weight: 800; margin-bottom: 1rem; animation: fadeIn 0.6s;">
                        🌾 AgriConnect
                    </h1>
                    <p style="font-size: 1.5rem; margin-bottom: 3rem; opacity: 0.95;">
                        Smart Agriculture Marketplace & AI-Powered Insights
                    </p>
                    
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-bottom: 2rem;">
                        <button class="btn btn-secondary btn-lg" onclick="window.router.navigate('/login?role=farmer')">
                            👨‍🌾 Farmer Demo
                        </button>
                        <button class="btn btn-outline btn-lg" onclick="window.router.navigate('/login?role=vendor')" style="border-color: white; color: white;">
                            🏪 Vendor Demo
                        </button>
                    </div>
                    
                    <p style="font-size: 0.875rem; opacity: 0.8;">
                        ✨ Try the interactive prototype with full user journeys
                    </p>
                </div>
            </section>
            
            <!-- Features Section -->
            <section style="padding: 4rem 1rem; background: white;">
                <div class="container">
                    <h2 class="text-center mb-xl" style="font-size: 2rem; font-weight: 700;">
                        Platform Features
                    </h2>
                    
                    <div class="grid grid-cols-3" style="margin-bottom: 3rem;">
                        <div class="card text-center">
                            <div style="font-size: 3rem; margin-bottom: 1rem;">🤖</div>
                            <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">AI-Powered Insights</h3>
                            <p style="color: var(--gray-600);">Weather forecasts, soil recommendations, and harvest predictions powered by smart algorithms</p>
                        </div>
                        
                        <div class="card text-center">
                            <div style="font-size: 3rem; margin-bottom: 1rem;">🛒</div>
                            <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Unified Marketplace</h3>
                            <p style="color: var(--gray-600);">Buy inputs from vendors, sell produce to buyers - all in one platform</p>
                        </div>
                        
                        <div class="card text-center">
                            <div style="font-size: 3rem; margin-bottom: 1rem;">💬</div>
                            <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Community Hub</h3>
                            <p style="color: var(--gray-600);">Connect with other farmers, share knowledge, and learn best practices</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- How It Works -->
            <section style="padding: 4rem 1rem; background: var(--gray-50);">
                <div class="container">
                    <h2 class="text-center mb-xl" style="font-size: 2rem; font-weight: 700;">
                        How It Works
                    </h2>
                    
                    <div class="grid grid-cols-2">
                        <!-- For Farmers -->
                        <div class="card">
                            <h3 style="font-size: 1.5rem; font-weight: 700; color: var(--primary); margin-bottom: 1.5rem;">
                                👨‍🌾 For Farmers
                            </h3>
                            <ol style="line-height: 2; color: var(--gray-700);">
                                <li><strong>Set up your farm profile</strong> - Add farm details, crops, and soil data</li>
                                <li><strong>Get AI insights</strong> - Receive weather alerts, soil recommendations, and yield predictions</li>
                                <li><strong>List your produce</strong> - Create listings for crops you want to sell</li>
                                <li><strong>Buy farm inputs</strong> - Purchase seeds, fertilizers, equipment from vendors</li>
                                <li><strong>Connect & learn</strong> - Join community discussions and share experiences</li>
                            </ol>
                        </div>
                        
                        <!-- For Vendors -->
                        <div class="card">
                            <h3 style="font-size: 1.5rem; font-weight: 700; color: var(--secondary); margin-bottom: 1.5rem;">
                                🏪 For Vendors
                            </h3>
                            <ol style="line-height: 2; color: var(--gray-700);">
                                <li><strong>Create your business profile</strong> - Set up vendor account and business details</li>
                                <li><strong>List products & services</strong> - Add seeds, fertilizers, equipment, and more</li>
                                <li><strong>View market insights</strong> - See trending crops and regional demand data</li>
                                <li><strong>Target farmers</strong> - Send customized offers to specific farmer segments</li>
                                <li><strong>Buy produce</strong> - Purchase directly from farmers in the marketplace</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- CTA Section -->
            <section style="padding: 4rem 1rem; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; text-align: center;">
                <div class="container">
                    <h2 style="font-size: 2rem; font-weight: 700; margin-bottom: 1rem;">
                        Ready to Explore?
                    </h2>
                    <p style="font-size: 1.125rem; margin-bottom: 2rem; opacity: 0.95;">
                        Try the interactive demo and experience all features
                    </p>
                    <button class="btn btn-lg" onclick="window.router.navigate('/login')" style="background: white; color: var(--secondary);">
                        🚀 Start Demo
                    </button>
                </div>
            </section>
            
            <!-- Footer -->
            <footer style="padding: 2rem 1rem; background: var(--gray-900); color: white; text-align: center;">
                <div class="container">
                    <p style="margin-bottom: 0.5rem;">🌾 AgriConnect Prototype v1.0</p>
                    <p style="font-size: 0.875rem; opacity: 0.7;">
                        Interactive MVP demonstrating all user journeys with mock data
                    </p>
                </div>
            </footer>
        </div>
    `;
}
