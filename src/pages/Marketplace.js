// ===== MARKETPLACE PAGE =====

import { appState } from '../utils/state.js';
import { router } from '../utils/router.js';
import { mockProducts, mockProduce, mockFarmers } from '../data/mockData.js';
import { showNotification, formatCurrency, createModal } from '../utils/ui.js';

export function renderMarketplace(params = {}) {
    const activeTab = params.tab || 'inputs';
    const allProducts = [...mockProducts, ...appState.getUserProducts()];
    const allProduce = [...mockProduce, ...appState.getUserProduce()];
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container">
                <!-- Header -->
                <div style="margin-bottom: 2rem;">
                    <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem;">
                        🛒 Marketplace
                    </h1>
                    <p style="color: var(--gray-600);">
                        Buy farm inputs from vendors or purchase produce from farmers
                    </p>
                </div>
                
                <!-- Tabs -->
                <div class="tabs">
                    <button class="tab ${activeTab === 'inputs' ? 'active' : ''}" onclick="switchTab('inputs')">
                        🌾 Farm Inputs
                    </button>
                    <button class="tab ${activeTab === 'produce' ? 'active' : ''}" onclick="switchTab('produce')">
                        🛍️ Fresh Produce
                    </button>
                </div>
                
                <!-- Filters -->
                <div class="card mb-lg">
                    <div class="grid grid-cols-4">
                        <div class="form-group mb-0">
                            <label class="form-label">Search</label>
                            <input type="text" class="form-input" id="searchQuery" placeholder="Search products...">
                        </div>
                        <div class="form-group mb-0" id="categoryFilter">
                            ${activeTab === 'inputs' ? `
                                <label class="form-label">Category</label>
                                <select class="form-select" id="filterCategory">
                                    <option value="">All Categories</option>
                                    <option value="Seeds">Seeds</option>
                                    <option value="Fertilizers">Fertilizers</option>
                                    <option value="Pesticides">Pesticides</option>
                                    <option value="Equipment">Equipment</option>
                                    <option value="Irrigation">Irrigation</option>
                                    <option value="Organic">Organic</option>
                                </select>
                            ` : `
                                <label class="form-label">Crop Type</label>
                                <select class="form-select" id="filterCrop">
                                    <option value="">All Crops</option>
                                    <option value="Wheat">Wheat</option>
                                    <option value="Rice">Rice</option>
                                    <option value="Cotton">Cotton</option>
                                    <option value="Soybean">Soybean</option>
                                </select>
                            `}
                        </div>
                        <div class="form-group mb-0">
                            <label class="form-label">Region</label>
                            <select class="form-select" id="filterRegion">
                                <option value="">All Regions</option>
                                <option value="Punjab">Punjab</option>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="Gujarat">Gujarat</option>
                                <option value="Karnataka">Karnataka</option>
                            </select>
                        </div>
                        <div class="form-group mb-0">
                            <label class="form-label">Sort By</label>
                            <select class="form-select" id="sortBy">
                                <option value="name">Name</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <!-- Products/Produce Grid -->
                <div id="marketplaceContent">
                    ${activeTab === 'inputs' ? renderProductsGrid(allProducts) : renderProduceGrid(allProduce)}
                </div>
            </div>
        </div>
    `;
}

function renderProductsGrid(products) {
    if (products.length === 0) {
        return `
            <div style="text-align: center; padding: 4rem; color: var(--gray-500);">
                <div style="font-size: 4rem; margin-bottom: 1rem;">📦</div>
                <h3>No products found</h3>
                <p>Try adjusting your filters</p>
            </div>
        `;
    }
    
    return `
        <div class="grid grid-cols-3">
            ${products.map(product => `
                <div class="card" style="transition: all 0.2s;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">${product.image || '📦'}</div>
                    <h3 class="font-bold text-lg mb-sm">${product.title}</h3>
                    <p class="text-sm text-gray mb-md" style="line-height: 1.5; min-height: 60px;">${product.description}</p>
                    
                    <div class="badge badge-info mb-md">${product.category}</div>
                    
                    <div style="border-top: 1px solid var(--gray-200); padding-top: 1rem; margin-top: 1rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                            <div>
                                <div class="text-sm text-gray">Price</div>
                                <div class="font-bold text-xl text-primary">${formatCurrency(product.price)}</div>
                                <div class="text-sm text-gray">${product.unit}</div>
                            </div>
                            <div class="text-right">
                                <div class="text-sm text-gray">Stock</div>
                                <div class="font-semibold">${product.stock} units</div>
                            </div>
                        </div>
                        
                        <div class="text-sm text-gray mb-md">
                            📍 ${product.region} • ${product.deliveryOptions.join(', ')}
                        </div>
                        
                        <button class="btn btn-primary" style="width: 100%;" onclick="addToCart('${product.id}', 'product')">
                            🛒 Add to Cart
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderProduceGrid(produce) {
    if (produce.length === 0) {
        return `
            <div style="text-align: center; padding: 4rem; color: var(--gray-500);">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🌾</div>
                <h3>No produce available</h3>
                <p>Check back later for fresh produce listings</p>
            </div>
        `;
    }
    
    return `
        <div class="grid grid-cols-3">
            ${produce.map(item => {
                const farmer = mockFarmers.find(f => f.id === item.farmerId);
                return `
                    <div class="card">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                            <div>
                                <h3 class="font-bold text-xl">${item.crop}</h3>
                                <div class="text-sm text-gray">From ${farmer?.farmName || 'Local Farm'}</div>
                            </div>
                            ${item.organic ? '<span class="badge badge-success">🌿 Organic</span>' : ''}
                        </div>
                        
                        <div class="grid grid-cols-2 gap-md mb-md">
                            <div>
                                <div class="text-sm text-gray">Quantity Available</div>
                                <div class="font-semibold">${item.quantity} ${item.unit}</div>
                            </div>
                            <div>
                                <div class="text-sm text-gray">Quality</div>
                                <div class="font-semibold">${item.quality}</div>
                            </div>
                        </div>
                        
                        <div style="border-top: 1px solid var(--gray-200); padding-top: 1rem; margin-top: 1rem;">
                            <div style="margin-bottom: 1rem;">
                                <div class="text-sm text-gray">Price</div>
                                <div class="font-bold text-2xl text-primary">${formatCurrency(item.price)}</div>
                                <div class="text-sm text-gray">${item.priceUnit}</div>
                            </div>
                            
                            <div class="text-sm text-gray mb-md">
                                📍 ${item.location} • Available: ${new Date(item.availableDate).toLocaleDateString('en-IN')}
                            </div>
                            
                            <div style="display: flex; gap: 0.5rem;">
                                <button class="btn btn-outline" style="flex: 1;" onclick="viewFarmerDetails('${farmer?.id}')">
                                    👨‍🌾 Farmer Info
                                </button>
                                <button class="btn btn-primary" style="flex: 1;" onclick="makePurchaseOffer('${item.id}', '${item.crop}', '${farmer?.name}', ${item.price})">
                                    💰 Make Offer
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

export function initMarketplace() {
    // Tab switching
    window.switchTab = (tab) => {
        router.navigate(`/marketplace?tab=${tab}`);
    };
    
    // Add to cart
    window.addToCart = (itemId, type) => {
        const item = type === 'product' 
            ? [...mockProducts, ...appState.getUserProducts()].find(p => p.id === itemId)
            : null;
        
        if (item) {
            appState.addToCart({ ...item, type });
            showNotification(`${item.title} added to cart!`, 'success');
        }
    };
    
    // Make purchase offer for produce
    window.makePurchaseOffer = (produceId, cropName, farmerName, currentPrice) => {
        const produce = [...mockProduce, ...appState.getUserProduce()].find(p => p.id === produceId);
        if (!produce) return;
        
        createModal(
            `💰 Make Purchase Offer - ${cropName}`,
            `
                <div class="mb-lg">
                    <div style="background: var(--primary-light); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1rem;">
                        <div class="grid grid-cols-2 gap-md">
                            <div>
                                <div class="text-sm text-gray">Farmer</div>
                                <div class="font-semibold">${farmerName}</div>
                            </div>
                            <div>
                                <div class="text-sm text-gray">Crop</div>
                                <div class="font-semibold">${cropName}</div>
                            </div>
                            <div>
                                <div class="text-sm text-gray">Available Quantity</div>
                                <div class="font-semibold">${produce.quantity} ${produce.unit}</div>
                            </div>
                            <div>
                                <div class="text-sm text-gray">Listed Price</div>
                                <div class="font-semibold">${formatCurrency(currentPrice)}/${produce.unit}</div>
                            </div>
                        </div>
                    </div>
                    
                    <form id="purchaseOfferForm">
                        <div class="form-group">
                            <label class="form-label">Quantity to Purchase (${produce.unit})</label>
                            <input type="number" class="form-input" id="offerQuantity" min="1" max="${produce.quantity}" value="${Math.min(100, produce.quantity)}" required>
                            <div class="form-hint">Maximum available: ${produce.quantity} ${produce.unit}</div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Your Offer Price (₹ per ${produce.unit})</label>
                            <input type="number" class="form-input" id="offerPrice" min="1" value="${currentPrice}" required>
                            <div class="form-hint">Farmer's listed price: ${formatCurrency(currentPrice)}/${produce.unit}</div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Additional Message (Optional)</label>
                            <textarea class="form-textarea" id="offerMessage" rows="3" placeholder="Any special requirements or delivery instructions..."></textarea>
                        </div>
                        
                        <div id="offerTotal" style="background: var(--gray-50); padding: 1rem; border-radius: var(--radius-md); margin-top: 1rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span class="font-semibold">Total Offer Value:</span>
                                <span class="font-bold text-primary text-xl" id="totalValue">${formatCurrency(Math.min(100, produce.quantity) * currentPrice)}</span>
                            </div>
                        </div>
                    </form>
                </div>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="submitPurchaseOffer('${produceId}', '${cropName}', '${farmerName}', '${produce.farmerId}')">
                    📤 Send Purchase Offer
                </button>
            `
        );
        
        // Update total dynamically
        const quantityInput = document.getElementById('offerQuantity');
        const priceInput = document.getElementById('offerPrice');
        const updateTotal = () => {
            const qty = parseFloat(quantityInput.value) || 0;
            const price = parseFloat(priceInput.value) || 0;
            document.getElementById('totalValue').textContent = formatCurrency(qty * price);
        };
        quantityInput?.addEventListener('input', updateTotal);
        priceInput?.addEventListener('input', updateTotal);
    };
    
    window.submitPurchaseOffer = (produceId, cropName, farmerName, farmerId) => {
        const quantity = parseFloat(document.getElementById('offerQuantity').value);
        const price = parseFloat(document.getElementById('offerPrice').value);
        const message = document.getElementById('offerMessage').value;
        
        if (!quantity || !price) {
            showNotification('Please enter valid quantity and price', 'error');
            return;
        }
        
        // Save the purchase offer
        appState.sendOffer({
            type: 'crop-purchase',
            produceId,
            cropName,
            farmerName,
            farmerId,
            quantity,
            offerPrice: price,
            message,
            status: 'Pending'
        });
        
        // Notify farmer
        appState.addNotification({
            type: 'offer',
            title: '🌾 New Crop Purchase Offer!',
            message: `A vendor wants to buy ${quantity}kg of your ${cropName} at ${formatCurrency(price)}/kg`
        });
        
        document.querySelector('.modal-overlay').remove();
        showNotification(`Purchase offer sent to ${farmerName} for ${cropName}!`, 'success', 'Offer Submitted');
    };
    
    // View farmer details
    window.viewFarmerDetails = (farmerId) => {
        const farmer = mockFarmers.find(f => f.id === farmerId);
        if (!farmer) return;
        
        createModal(
            `👨‍🌾 ${farmer.name}`,
            `
                <div>
                    <div class="mb-lg">
                        <h3 class="font-bold text-lg mb-sm">${farmer.farmName}</h3>
                        <div class="text-gray">📍 ${farmer.region} • ${farmer.size} acres</div>
                        <div class="mt-sm">Rating: ${'⭐'.repeat(Math.floor(farmer.rating))} ${farmer.rating}</div>
                    </div>
                    
                    <div class="mb-md">
                        <div class="text-sm text-gray mb-sm">Main Crops</div>
                        <div>
                            ${farmer.crops.map(crop => `<span class="badge badge-primary" style="margin-right: 0.5rem;">${crop}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="mb-md">
                        <div class="text-sm text-gray mb-sm">Contact</div>
                        <div>${farmer.phone}</div>
                        <div>${farmer.email}</div>
                    </div>
                </div>
            `,
            `<button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">Close</button>`
        );
    };
    
    // Filters
    const searchQuery = document.getElementById('searchQuery');
    const filterCategory = document.getElementById('filterCategory');
    const filterCrop = document.getElementById('filterCrop');
    const filterRegion = document.getElementById('filterRegion');
    const sortBy = document.getElementById('sortBy');
    
    const applyFilters = () => {
        // Get current tab from URL
        const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
        const activeTab = params.get('tab') || 'inputs';
        
        let items = activeTab === 'inputs' 
            ? [...mockProducts, ...appState.getUserProducts()]
            : [...mockProduce, ...appState.getUserProduce()];
        
        // Search filter
        if (searchQuery?.value) {
            const query = searchQuery.value.toLowerCase();
            items = items.filter(item => 
                (item.title || item.crop || '').toLowerCase().includes(query) ||
                (item.description || '').toLowerCase().includes(query)
            );
        }
        
        // Category/Crop filter
        if (activeTab === 'inputs' && filterCategory?.value) {
            items = items.filter(item => item.category === filterCategory.value);
        } else if (activeTab === 'produce' && filterCrop?.value) {
            items = items.filter(item => item.crop === filterCrop.value);
        }
        
        // Region filter
        if (filterRegion?.value) {
            items = items.filter(item => item.region === filterRegion.value || item.location === filterRegion.value);
        }
        
        // Sort
        if (sortBy?.value) {
            switch (sortBy.value) {
                case 'price-low':
                    items.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    items.sort((a, b) => b.price - a.price);
                    break;
                case 'name':
                    items.sort((a, b) => ((a.title || a.crop) || '').localeCompare((b.title || b.crop) || ''));
                    break;
            }
        }
        
        // Re-render
        const content = document.getElementById('marketplaceContent');
        if (content) {
            content.innerHTML = activeTab === 'inputs' 
                ? renderProductsGrid(items)
                : renderProduceGrid(items);
        }
    };
    
    searchQuery?.addEventListener('input', applyFilters);
    filterCategory?.addEventListener('change', applyFilters);
    filterCrop?.addEventListener('change', applyFilters);
    filterRegion?.addEventListener('change', applyFilters);
    sortBy?.addEventListener('change', applyFilters);
}
