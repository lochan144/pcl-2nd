// ===== VENDOR DASHBOARD =====

import { appState } from '../utils/state.js';
import { router } from '../utils/router.js';
import { mockVendors, mockProducts, mockFarmers, marketInsights } from '../data/mockData.js';
import { showNotification, formatCurrency, createModal, validateForm, exportToCSV, formatRelativeTime } from '../utils/ui.js';
import { getMarketDemandScore } from '../utils/aiSimulation.js';

let currentVendor = null;

export function renderVendorDashboard() {
    currentVendor = mockVendors[0]; // In real app, would match by username
    
    const userProducts = [...appState.getUserProducts(), ...mockProducts.filter(p => p.vendorId === currentVendor.id)];
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container">
                <!-- Header -->
                <div style="margin-bottom: 2rem;">
                    <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem;">
                        🏪 Vendor Dashboard
                    </h1>
                    <p style="color: var(--gray-600);">
                        Welcome back, ${currentVendor.businessName}! Manage your products and view market insights.
                    </p>
                </div>
                
                <!-- Quick Stats -->
                <div class="grid grid-cols-4 mb-xl">
                    <div class="stat-card">
                        <div class="stat-label">Total Products</div>
                        <div class="stat-value">${userProducts.length}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Active Offers</div>
                        <div class="stat-value">${appState.getOffers().length}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Business Rating</div>
                        <div class="stat-value">${currentVendor.rating} ⭐</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Region</div>
                        <div class="stat-value" style="font-size: 1rem;">${currentVendor.region}</div>
                    </div>
                </div>
                
                <!-- Vendor Overview -->
                <div class="card mb-lg">
                    <div class="card-header">
                        <h2 class="card-title">🏢 Business Overview</h2>
                        <button class="btn btn-sm btn-outline" onclick="editVendorDetails()">
                            ✏️ Edit
                        </button>
                    </div>
                    <div class="grid grid-cols-3">
                        <div>
                            <div class="text-gray text-sm mb-sm">Business Name</div>
                            <div class="font-semibold">${currentVendor.businessName}</div>
                        </div>
                        <div>
                            <div class="text-gray text-sm mb-sm">Category</div>
                            <div class="font-semibold">${currentVendor.category}</div>
                        </div>
                        <div>
                            <div class="text-gray text-sm mb-sm">Contact</div>
                            <div class="font-semibold">${currentVendor.phone}</div>
                        </div>
                    </div>
                </div>
                
                <!-- Market Insights -->
                <div class="card mb-lg" style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);">
                    <div class="card-header">
                        <h2 class="card-title">📈 Market Insights & Trends</h2>
                    </div>
                    
                    <h3 class="font-semibold mb-md">🔥 Trending Crops</h3>
                    <div class="grid grid-cols-2 mb-lg">
                        ${marketInsights.trendingCrops.map(crop => {
                            const demandScore = getMarketDemandScore(crop.crop, currentVendor.region);
                            return `
                                <div class="card" style="background: white;">
                                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                                        <div>
                                            <h4 class="font-bold text-lg">${crop.crop}</h4>
                                            <div class="text-sm text-gray">Current Market Price: ${formatCurrency(crop.price)}/kg</div>
                                        </div>
                                        <div style="font-size: 1.5rem;">
                                            ${crop.trend === 'up' ? '📈' : crop.trend === 'down' ? '📉' : '➡️'}
                                        </div>
                                    </div>
                                    
                                    <div class="grid grid-cols-2 gap-md mb-md">
                                        <div>
                                            <div class="text-sm text-gray">Demand Score</div>
                                            <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem;">
                                                <div style="flex: 1; background: var(--gray-200); height: 6px; border-radius: 999px; overflow: hidden;">
                                                    <div style="width: ${crop.demand}%; height: 100%; background: var(--primary);"></div>
                                                </div>
                                                <span class="text-sm font-semibold">${crop.demand}%</span>
                                            </div>
                                        </div>
                                        <div>
                                            <div class="text-sm text-gray">Supply Score</div>
                                            <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem;">
                                                <div style="flex: 1; background: var(--gray-200); height: 6px; border-radius: 999px; overflow: hidden;">
                                                    <div style="width: ${crop.supply}%; height: 100%; background: var(--secondary);"></div>
                                                </div>
                                                <span class="text-sm font-semibold">${crop.supply}%</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="badge badge-${crop.trend === 'up' ? 'success' : crop.trend === 'down' ? 'danger' : 'info'}">
                                        ${crop.trend === 'up' ? 'Rising Demand' : crop.trend === 'down' ? 'Declining' : 'Stable'}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    <h3 class="font-semibold mb-md">🗺️ Regional Demand Hotspots</h3>
                    <div class="grid grid-cols-4">
                        ${marketInsights.regionalDemand.map(item => `
                            <div style="background: white; padding: 1rem; border-radius: var(--radius-md); text-align: center;">
                                <div class="font-bold text-primary text-lg">${item.score}</div>
                                <div class="text-sm font-semibold">${item.crop}</div>
                                <div class="text-sm text-gray">${item.region}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Product Manager -->
                <div class="card mb-lg">
                    <div class="card-header">
                        <h2 class="card-title">📦 My Products & Services</h2>
                        <button class="btn btn-primary btn-sm" onclick="addProduct()">
                            + Add Product
                        </button>
                    </div>
                    ${userProducts.length === 0 ? `
                        <div style="text-align: center; padding: 3rem; color: var(--gray-500);">
                            <div style="font-size: 3rem; margin-bottom: 1rem;">📦</div>
                            <p>No products listed yet. Add your first product!</p>
                        </div>
                    ` : `
                        <div class="grid grid-cols-3">
                            ${userProducts.map(product => `
                                <div class="card" style="background: var(--gray-50);">
                                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">${product.image || '📦'}</div>
                                    <h3 class="font-bold mb-sm">${product.title}</h3>
                                    <p class="text-sm text-gray mb-md" style="line-height: 1.4;">${product.description.substring(0, 80)}...</p>
                                    
                                    <div class="grid grid-cols-2 gap-sm mb-md">
                                        <div>
                                            <div class="text-sm text-gray">Price</div>
                                            <div class="font-semibold text-primary">${formatCurrency(product.price)}</div>
                                            <div class="text-sm text-gray">${product.unit}</div>
                                        </div>
                                        <div>
                                            <div class="text-sm text-gray">Stock</div>
                                            <div class="font-semibold">${product.stock} units</div>
                                        </div>
                                    </div>
                                    
                                    <div class="badge badge-info mb-md">${product.category}</div>
                                    
                                    <div style="display: flex; gap: 0.5rem;">
                                        <button class="btn btn-sm btn-outline" style="flex: 1;" onclick="editProduct('${product.id}')">
                                            ✏️ Edit
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
                
                <!-- Targeted Offers -->
                <div class="card mb-lg">
                    <div class="card-header">
                        <h2 class="card-title">🎯 Send Targeted Offers</h2>
                    </div>
                    <p class="text-gray mb-lg">Filter and select farmers to send personalized product offers</p>
                    
                    <div class="grid grid-cols-2 mb-lg">
                        <div class="form-group">
                            <label class="form-label">Filter by Region</label>
                            <select class="form-select" id="filterRegion">
                                <option value="">All Regions</option>
                                <option value="Punjab">Punjab</option>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="Gujarat">Gujarat</option>
                                <option value="Karnataka">Karnataka</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Filter by Crop</label>
                            <select class="form-select" id="filterCrop">
                                <option value="">All Crops</option>
                                <option value="Wheat">Wheat</option>
                                <option value="Rice">Rice</option>
                                <option value="Cotton">Cotton</option>
                                <option value="Soybean">Soybean</option>
                            </select>
                        </div>
                    </div>
                    
                    <div id="farmersList">
                        ${renderFarmersList(mockFarmers)}
                    </div>
                </div>
                
                <!-- Crop Purchase Requests -->
                <div class="card mb-lg" style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);">
                    <div class="card-header">
                        <h2 class="card-title">🌾 My Crop Purchase Requests</h2>
                        <button class="btn btn-primary btn-sm" onclick="window.router.navigate('/marketplace?tab=produce')">
                            + Browse Available Crops
                        </button>
                    </div>
                    <p class="text-gray mb-lg">Track your purchase offers sent to farmers for their crops</p>
                    
                    <div id="purchaseRequests">
                        ${renderPurchaseRequests()}
                    </div>
                </div>
                
                <!-- Quick Actions -->
                <div class="grid grid-cols-4 gap-md">
                    <button class="btn btn-primary" onclick="window.router.navigate('/marketplace?tab=produce')">
                        🌾 Browse & Buy Crops
                    </button>
                    <button class="btn btn-outline" onclick="window.router.navigate('/marketplace?tab=inputs')">
                        📦 My Products
                    </button>
                    <button class="btn btn-outline" onclick="window.router.navigate('/orders')">
                        � Order History
                    </button>
                    <button class="btn btn-outline" onclick="exportProductData()">
                        📥 Export Data
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderFarmersList(farmers) {
    return `
        <div class="grid grid-cols-2" style="max-height: 400px; overflow-y: auto;">
            ${farmers.map(farmer => `
                <div class="card" style="background: var(--gray-50); margin-bottom: 0.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <h4 class="font-bold">${farmer.name}</h4>
                            <div class="text-sm text-gray">${farmer.farmName}</div>
                            <div class="text-sm text-gray">${farmer.region} • ${farmer.size} acres</div>
                            <div class="text-sm mt-sm">
                                Crops: ${farmer.crops.map(c => `<span class="badge badge-primary" style="font-size: 0.7rem; margin-right: 0.25rem;">${c}</span>`).join('')}
                            </div>
                        </div>
                        <button class="btn btn-sm btn-primary" onclick="sendOfferToFarmer('${farmer.id}', '${farmer.name}')">
                            Send Product Offer
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderPurchaseRequests() {
    const offers = appState.getOffers().filter(o => o.type === 'crop-purchase');
    
    if (offers.length === 0) {
        return `
            <div class="text-center" style="padding: 2rem; color: var(--gray-500);">
                <div style="font-size: 2rem; margin-bottom: 0.5rem;">🌾</div>
                <p>No crop purchase requests yet.</p>
                <p class="text-sm">Browse the marketplace to find crops and make purchase offers to farmers.</p>
            </div>
        `;
    }
    
    return `
        <div class="grid gap-md">
            ${offers.reverse().map(offer => `
                <div class="card" style="background: white;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                        <div>
                            <h4 class="font-bold">${offer.cropName}</h4>
                            <div class="text-sm text-gray">Farmer: ${offer.farmerName}</div>
                        </div>
                        <span class="badge badge-warning">${offer.status}</span>
                    </div>
                    <div class="grid grid-cols-3 gap-md mb-sm">
                        <div>
                            <div class="text-sm text-gray">Quantity</div>
                            <div class="font-semibold">${offer.quantity} kg</div>
                        </div>
                        <div>
                            <div class="text-sm text-gray">Offer Price</div>
                            <div class="font-semibold text-primary">${formatCurrency(offer.offerPrice)}/kg</div>
                        </div>
                        <div>
                            <div class="text-sm text-gray">Total Value</div>
                            <div class="font-semibold">${formatCurrency(offer.quantity * offer.offerPrice)}</div>
                        </div>
                    </div>
                    <div class="text-sm text-gray">Sent: ${formatRelativeTime(offer.date)}</div>
                </div>
            `).join('')}
        </div>
    `;
}

export function initVendorDashboard() {
    // Filter farmers
    const filterRegion = document.getElementById('filterRegion');
    const filterCrop = document.getElementById('filterCrop');
    
    const applyFilters = () => {
        const region = filterRegion?.value || '';
        const crop = filterCrop?.value || '';
        
        let filtered = mockFarmers;
        
        if (region) {
            filtered = filtered.filter(f => f.region === region);
        }
        
        if (crop) {
            filtered = filtered.filter(f => f.crops.includes(crop));
        }
        
        const farmersList = document.getElementById('farmersList');
        if (farmersList) {
            farmersList.innerHTML = renderFarmersList(filtered);
        }
    };
    
    filterRegion?.addEventListener('change', applyFilters);
    filterCrop?.addEventListener('change', applyFilters);
    
    // Edit vendor details
    window.editVendorDetails = () => {
        const modal = createModal(
            '✏️ Edit Business Details',
            `
                <form id="editVendorForm">
                    <div class="form-group">
                        <label class="form-label">Business Name</label>
                        <input type="text" class="form-input" id="businessName" value="${currentVendor.businessName}" required>
                    </div>
                    <div class="grid grid-cols-2 gap-md">
                        <div class="form-group">
                            <label class="form-label">Category</label>
                            <input type="text" class="form-input" id="category" value="${currentVendor.category}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Region</label>
                            <input type="text" class="form-input" id="region" value="${currentVendor.region}" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Contact Phone</label>
                        <input type="tel" class="form-input" id="phone" value="${currentVendor.phone}" required>
                    </div>
                </form>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="saveVendorDetails()">Save Changes</button>
            `
        );
    };
    
    window.saveVendorDetails = () => {
        currentVendor.businessName = document.getElementById('businessName').value;
        currentVendor.category = document.getElementById('category').value;
        currentVendor.region = document.getElementById('region').value;
        currentVendor.phone = document.getElementById('phone').value;
        
        document.querySelector('.modal-overlay').remove();
        showNotification('Business details updated!', 'success');
        router.navigate('/vendor-dashboard');
    };
    
    // Add product
    window.addProduct = () => {
        const modal = createModal(
            '📦 Add New Product',
            `
                <form id="addProductForm">
                    <div class="form-group">
                        <label class="form-label">Product Title</label>
                        <input type="text" class="form-input" id="title" placeholder="e.g., NPK Fertilizer 19-19-19" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Description</label>
                        <textarea class="form-textarea" id="description" placeholder="Detailed product description..." required></textarea>
                    </div>
                    <div class="grid grid-cols-2 gap-md">
                        <div class="form-group">
                            <label class="form-label">Category</label>
                            <select class="form-select" id="category" required>
                                <option value="">Select category...</option>
                                <option value="Seeds">Seeds</option>
                                <option value="Fertilizers">Fertilizers</option>
                                <option value="Pesticides">Pesticides</option>
                                <option value="Equipment">Equipment</option>
                                <option value="Irrigation">Irrigation</option>
                                <option value="Organic">Organic Inputs</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Icon/Emoji</label>
                            <input type="text" class="form-input" id="image" placeholder="🌾" maxlength="2">
                        </div>
                    </div>
                    <div class="grid grid-cols-3 gap-md">
                        <div class="form-group">
                            <label class="form-label">Price (₹)</label>
                            <input type="number" class="form-input" id="price" min="1" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Unit</label>
                            <input type="text" class="form-input" id="unit" placeholder="e.g., 50kg bag" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Stock</label>
                            <input type="number" class="form-input" id="stock" min="0" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Delivery Options (comma-separated)</label>
                        <input type="text" class="form-input" id="deliveryOptions" placeholder="Home Delivery, Pickup" required>
                    </div>
                </form>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="saveProduct()">Add Product</button>
            `
        );
    };
    
    window.saveProduct = () => {
        const formData = {
            title: document.getElementById('title').value,
            description: document.getElementById('description').value,
            category: document.getElementById('category').value,
            price: parseFloat(document.getElementById('price').value),
            unit: document.getElementById('unit').value,
            stock: parseInt(document.getElementById('stock').value),
            image: document.getElementById('image').value || '📦',
            deliveryOptions: document.getElementById('deliveryOptions').value.split(',').map(s => s.trim()),
            region: currentVendor.region
        };
        
        const validation = validateForm(formData, {
            title: { required: true, label: 'Product Title' },
            description: { required: true, label: 'Description' },
            category: { required: true, label: 'Category' },
            price: { required: true, min: 1, label: 'Price' },
            stock: { required: true, min: 0, label: 'Stock' }
        });
        
        if (!validation.isValid) {
            showNotification(Object.values(validation.errors)[0], 'error');
            return;
        }
        
        appState.addProduct(formData);
        document.querySelector('.modal-overlay').remove();
        showNotification('Product added successfully!', 'success');
        router.navigate('/vendor-dashboard');
    };
    
    // Send offer to farmer
    window.sendOfferToFarmer = (farmerId, farmerName) => {
        const products = [...appState.getUserProducts(), ...mockProducts.filter(p => p.vendorId === currentVendor.id)];
        
        const modal = createModal(
            `🎯 Send Product Offer to ${farmerName}`,
            `
                <div class="mb-md" style="background: var(--info-light); padding: 1rem; border-radius: var(--radius-md);">
                    <strong>📦 Selling Farm Inputs:</strong> Send special offers for your products (seeds, fertilizers, equipment) to this farmer.
                </div>
                <form id="sendOfferForm">
                    <div class="form-group">
                        <label class="form-label">Select Product</label>
                        <select class="form-select" id="offerProduct" required>
                            <option value="">Choose a product...</option>
                            ${products.map(p => `<option value="${p.id}">${p.title} - ${formatCurrency(p.price)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Special Discount (%)</label>
                        <input type="number" class="form-input" id="discount" min="0" max="100" value="10">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Offer Message</label>
                        <textarea class="form-textarea" id="offerMessage" required>We have a special offer for you! Get this product at a discounted price.</textarea>
                    </div>
                </form>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="confirmSendOffer('${farmerId}', '${farmerName}')">Send Product Offer</button>
            `
        );
    };
    
    window.confirmSendOffer = (farmerId, farmerName) => {
        const productId = document.getElementById('offerProduct').value;
        const discount = document.getElementById('discount').value;
        const message = document.getElementById('offerMessage').value;
        
        if (!productId) {
            showNotification('Please select a product', 'error');
            return;
        }
        
        appState.sendOffer({
            type: 'product-offer',
            farmerId,
            farmerName,
            productId,
            discount,
            message
        });
        
        document.querySelector('.modal-overlay').remove();
        showNotification(`Product offer sent to ${farmerName} successfully!`, 'success');
    };
    
    // Export product data
    window.exportProductData = () => {
        const products = appState.getUserProducts();
        if (products.length === 0) {
            showNotification('No product data to export', 'warning');
            return;
        }
        exportToCSV(products, 'my-products.csv');
    };
}
