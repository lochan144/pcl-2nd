// ===== FARMER DASHBOARD =====

import { appState } from '../utils/state.js';
import { router } from '../utils/router.js';
import { mockFarmers, mockWeather, mockProduce } from '../data/mockData.js';
import { getSoilRecommendation, getHarvestPrediction, getPestRiskAssessment } from '../utils/aiSimulation.js';
import { showNotification, formatCurrency, createModal, closeModal, validateForm } from '../utils/ui.js';

let currentFarmer = null;

export function renderFarmerDashboard() {
    // Get current user's farmer data (or default to first farmer)
    currentFarmer = mockFarmers[0]; // In real app, would match by username
    
    // Get AI insights
    const soilInsights = getSoilRecommendation(currentFarmer.soilN, currentFarmer.soilP, currentFarmer.soilK);
    const harvestPrediction = getHarvestPrediction(
        currentFarmer.crops[0],
        currentFarmer.size,
        currentFarmer.soilN,
        currentFarmer.soilP,
        currentFarmer.soilK,
        currentFarmer.region
    );
    const pestRisk = getPestRiskAssessment(currentFarmer.crops[0], currentFarmer.region);
    const weather = mockWeather[currentFarmer.region] || mockWeather.Punjab;
    
    // Get user's produce listings
    const userProduce = [...appState.getUserProduce(), ...mockProduce.filter(p => p.farmerId === currentFarmer.id)];
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container">
                <!-- Header -->
                <div style="margin-bottom: 2rem;">
                    <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem;">
                        👨‍🌾 Farmer Dashboard
                    </h1>
                    <p style="color: var(--gray-600);">
                        Welcome back, ${currentFarmer.name}! Here's your farm overview and AI insights.
                    </p>
                </div>
                
                <!-- Quick Stats -->
                <div class="grid grid-cols-4 mb-xl">
                    <div class="stat-card">
                        <div class="stat-label">Farm Size</div>
                        <div class="stat-value">${currentFarmer.size} <span style="font-size: 1rem;">acres</span></div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Main Crops</div>
                        <div class="stat-value" style="font-size: 1.25rem;">${currentFarmer.crops.join(', ')}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Soil Health</div>
                        <div class="stat-value">
                            <span class="badge badge-${soilInsights.overall.color}" style="font-size: 1rem; padding: 0.5rem 1rem;">
                                ${soilInsights.overall.status}
                            </span>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Produce Listings</div>
                        <div class="stat-value">${userProduce.length}</div>
                    </div>
                </div>
                
                <!-- Farm Details Card -->
                <div class="card mb-lg">
                    <div class="card-header">
                        <h2 class="card-title">🏡 Farm Details</h2>
                        <button class="btn btn-sm btn-outline" onclick="editFarmDetails()">
                            ✏️ Edit
                        </button>
                    </div>
                    <div class="grid grid-cols-3">
                        <div>
                            <div class="text-gray text-sm mb-sm">Farm Name</div>
                            <div class="font-semibold">${currentFarmer.farmName}</div>
                        </div>
                        <div>
                            <div class="text-gray text-sm mb-sm">Region</div>
                            <div class="font-semibold">${currentFarmer.region}</div>
                        </div>
                        <div>
                            <div class="text-gray text-sm mb-sm">Contact</div>
                            <div class="font-semibold">${currentFarmer.phone}</div>
                        </div>
                    </div>
                    <div class="grid grid-cols-3 mt-lg">
                        <div>
                            <div class="text-gray text-sm mb-sm">Nitrogen (N)</div>
                            <div class="font-semibold">${currentFarmer.soilN}</div>
                        </div>
                        <div>
                            <div class="text-gray text-sm mb-sm">Phosphorus (P)</div>
                            <div class="font-semibold">${currentFarmer.soilP}</div>
                        </div>
                        <div>
                            <div class="text-gray text-sm mb-sm">Potassium (K)</div>
                            <div class="font-semibold">${currentFarmer.soilK}</div>
                        </div>
                    </div>
                </div>
                
                <!-- AI Insights Section -->
                <div class="grid grid-cols-2 mb-lg">
                    <!-- Weather Forecast -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">🌤️ 7-Day Weather Forecast</h2>
                        </div>
                        <div style="display: flex; gap: 0.5rem; overflow-x: auto;">
                            ${weather.map(day => `
                                <div style="flex: 0 0 auto; text-align: center; padding: 0.75rem; background: var(--gray-50); border-radius: var(--radius-md); min-width: 90px;">
                                    <div class="text-sm font-semibold">${day.day}</div>
                                    <div style="font-size: 1.5rem; margin: 0.5rem 0;">${getWeatherIcon(day.condition)}</div>
                                    <div class="font-bold">${day.temp}°C</div>
                                    <div class="text-sm text-gray">${day.condition}</div>
                                    ${day.rainfall > 0 ? `<div class="text-sm text-primary mt-sm">💧 ${day.rainfall}mm</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Soil Recommendation -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">🧪 Soil Health Analysis</h2>
                        </div>
                        <div style="margin-bottom: 1rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                <span class="font-semibold">Overall Health Score</span>
                                <span class="badge badge-${soilInsights.overall.color}">${soilInsights.overall.status}</span>
                            </div>
                            <div style="background: var(--gray-200); height: 8px; border-radius: 999px; overflow: hidden;">
                                <div style="width: ${soilInsights.overall.score}%; height: 100%; background: var(--${soilInsights.overall.color}); transition: width 0.5s;"></div>
                            </div>
                        </div>
                        <div class="text-sm text-gray mb-md">${soilInsights.summary}</div>
                        ${soilInsights.recommendations.filter(r => r.priority === 'high').slice(0, 2).map(rec => `
                            <div style="background: var(--gray-50); padding: 0.75rem; border-radius: var(--radius-md); margin-bottom: 0.5rem; border-left: 3px solid var(--${rec.status === 'low' ? 'danger' : 'warning'});">
                                <div class="font-semibold text-sm">${rec.nutrient}</div>
                                <div class="text-sm text-gray">${rec.action}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="grid grid-cols-2 mb-lg">
                    <!-- Harvest Prediction -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">📊 Harvest Prediction (${currentFarmer.crops[0]})</h2>
                        </div>
                        <div style="text-align: center; margin-bottom: 1.5rem;">
                            <div class="text-gray text-sm mb-sm">Estimated Total Yield</div>
                            <div style="font-size: 2.5rem; font-weight: 700; color: var(--primary);">
                                ${harvestPrediction.totalYield.toLocaleString()} <span style="font-size: 1rem;">kg</span>
                            </div>
                            <div class="text-gray text-sm">
                                Estimated Value: ${formatCurrency(harvestPrediction.estimatedValue)}
                            </div>
                        </div>
                        <div class="grid grid-cols-3 gap-md">
                            <div class="text-center">
                                <div class="text-sm text-gray">Yield/Acre</div>
                                <div class="font-bold">${harvestPrediction.yieldPerAcre} kg</div>
                            </div>
                            <div class="text-center">
                                <div class="text-sm text-gray">Confidence</div>
                                <div class="font-bold">${harvestPrediction.confidence}%</div>
                            </div>
                            <div class="text-center">
                                <div class="text-sm text-gray">Est. Harvest</div>
                                <div class="font-bold text-sm">${new Date(harvestPrediction.harvestDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</div>
                            </div>
                        </div>
                        <div class="mt-md text-sm" style="background: var(--primary-light); padding: 0.75rem; border-radius: var(--radius-md);">
                            <strong>Factors:</strong> Soil ${harvestPrediction.factors.soil}, Weather ${harvestPrediction.factors.weather}
                        </div>
                    </div>
                    
                    <!-- Pest/Disease Risk -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">🐛 Pest & Disease Risk</h2>
                            <span class="badge badge-${pestRisk.overallRisk.color}">${pestRisk.overallRisk.level} Risk</span>
                        </div>
                        ${pestRisk.risks.map(risk => `
                            <div style="background: var(--gray-50); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 0.75rem; border-left: 4px solid var(--${risk.risk === 'High' ? 'danger' : risk.risk === 'Medium' ? 'warning' : 'success'});">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                    <span class="font-semibold">${risk.condition}</span>
                                    <span class="badge badge-${risk.risk === 'High' ? 'danger' : risk.risk === 'Medium' ? 'warning' : 'success'} ">${risk.risk}</span>
                                </div>
                                <div class="text-sm text-gray">${risk.prevention}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- My Produce Listings -->
                <div class="card mb-lg">
                    <div class="card-header">
                        <h2 class="card-title">🌾 My Produce Listings</h2>
                        <button class="btn btn-primary btn-sm" onclick="addProduceListing()">
                            + Add Listing
                        </button>
                    </div>
                    ${userProduce.length === 0 ? `
                        <div style="text-align: center; padding: 3rem; color: var(--gray-500);">
                            <div style="font-size: 3rem; margin-bottom: 1rem;">📦</div>
                            <p>No produce listings yet. Create your first listing!</p>
                        </div>
                    ` : `
                        <div class="grid grid-cols-2">
                            ${userProduce.map(produce => `
                                <div class="card" style="background: var(--gray-50);">
                                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                                        <div>
                                            <h3 class="font-bold text-lg">${produce.crop}</h3>
                                            <div class="text-sm text-gray">${produce.location}</div>
                                        </div>
                                        ${produce.organic ? '<span class="badge badge-success">Organic</span>' : ''}
                                    </div>
                                    <div class="grid grid-cols-2 gap-md mb-md">
                                        <div>
                                            <div class="text-sm text-gray">Quantity</div>
                                            <div class="font-semibold">${produce.quantity} ${produce.unit}</div>
                                        </div>
                                        <div>
                                            <div class="text-sm text-gray">Price</div>
                                            <div class="font-semibold">${formatCurrency(produce.price)}/${produce.unit}</div>
                                        </div>
                                    </div>
                                    <div class="text-sm text-gray mb-md">
                                        Available: ${new Date(produce.availableDate).toLocaleDateString('en-IN')}
                                    </div>
                                    <div class="badge badge-info">${produce.quality}</div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
                
                <!-- Quick Actions -->
                <div class="grid grid-cols-4 gap-md">
                    <button class="btn btn-outline" onclick="window.router.navigate('/marketplace')">
                        🛒 Browse Inputs
                    </button>
                    <button class="btn btn-outline" onclick="window.router.navigate('/community')">
                        💬 Community Hub
                    </button>
                    <button class="btn btn-outline" onclick="window.router.navigate('/orders')">
                        📦 My Orders
                    </button>
                    <button class="btn btn-outline" onclick="exportProduceData()">
                        📥 Export Data
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getWeatherIcon(condition) {
    const icons = {
        'Sunny': '☀️',
        'Partly Cloudy': '⛅',
        'Cloudy': '☁️',
        'Rainy': '🌧️'
    };
    return icons[condition] || '🌤️';
}

export function initFarmerDashboard() {
    // Edit farm details
    window.editFarmDetails = () => {
        const modal = createModal(
            '✏️ Edit Farm Details',
            `
                <form id="editFarmForm">
                    <div class="form-group">
                        <label class="form-label">Farm Name</label>
                        <input type="text" class="form-input" id="farmName" value="${currentFarmer.farmName}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Region</label>
                        <input type="text" class="form-input" id="region" value="${currentFarmer.region}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Farm Size (acres)</label>
                        <input type="number" class="form-input" id="size" value="${currentFarmer.size}" min="1" required>
                    </div>
                    <div class="grid grid-cols-3 gap-md">
                        <div class="form-group">
                            <label class="form-label">Nitrogen (N)</label>
                            <input type="number" class="form-input" id="soilN" value="${currentFarmer.soilN}" min="0" max="100" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phosphorus (P)</label>
                            <input type="number" class="form-input" id="soilP" value="${currentFarmer.soilP}" min="0" max="100" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Potassium (K)</label>
                            <input type="number" class="form-input" id="soilK" value="${currentFarmer.soilK}" min="0" max="100" required>
                        </div>
                    </div>
                </form>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="saveFarmDetails()">Save Changes</button>
            `
        );
    };
    
    window.saveFarmDetails = () => {
        currentFarmer.farmName = document.getElementById('farmName').value;
        currentFarmer.region = document.getElementById('region').value;
        currentFarmer.size = parseInt(document.getElementById('size').value);
        currentFarmer.soilN = parseInt(document.getElementById('soilN').value);
        currentFarmer.soilP = parseInt(document.getElementById('soilP').value);
        currentFarmer.soilK = parseInt(document.getElementById('soilK').value);
        
        document.querySelector('.modal-overlay').remove();
        showNotification('Farm details updated successfully!', 'success');
        router.navigate('/farmer-dashboard');
    };
    
    // Add produce listing
    window.addProduceListing = () => {
        const modal = createModal(
            '🌾 Create Produce Listing',
            `
                <form id="addProduceForm">
                    <div class="form-group">
                        <label class="form-label">Crop/Produce</label>
                        <select class="form-select" id="crop" required>
                            <option value="">Select crop...</option>
                            ${currentFarmer.crops.map(crop => `<option value="${crop}">${crop}</option>`).join('')}
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div class="grid grid-cols-2 gap-md">
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" class="form-input" id="quantity" min="1" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Unit</label>
                            <select class="form-select" id="unit" required>
                                <option value="kg">Kilograms (kg)</option>
                                <option value="quintal">Quintal</option>
                                <option value="ton">Ton</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-md">
                        <div class="form-group">
                            <label class="form-label">Price per Unit (₹)</label>
                            <input type="number" class="form-input" id="price" min="1" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Available Date</label>
                            <input type="date" class="form-input" id="availableDate" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Quality Grade</label>
                        <select class="form-select" id="quality" required>
                            <option value="Grade A">Grade A (Premium)</option>
                            <option value="Grade B">Grade B (Good)</option>
                            <option value="Grade C">Grade C (Standard)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="checkbox" id="organic" style="width: auto;">
                            <span>Organic Certified</span>
                        </label>
                    </div>
                </form>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="saveProduceListing()">Create Listing</button>
            `
        );
    };
    
    window.saveProduceListing = () => {
        const formData = {
            crop: document.getElementById('crop').value,
            quantity: parseFloat(document.getElementById('quantity').value),
            unit: document.getElementById('unit').value,
            price: parseFloat(document.getElementById('price').value),
            availableDate: document.getElementById('availableDate').value,
            quality: document.getElementById('quality').value,
            organic: document.getElementById('organic').checked,
            location: currentFarmer.region,
            priceUnit: 'per ' + document.getElementById('unit').value
        };
        
        const validation = validateForm(formData, {
            crop: { required: true, label: 'Crop' },
            quantity: { required: true, min: 1, label: 'Quantity' },
            price: { required: true, min: 1, label: 'Price' },
            availableDate: { required: true, label: 'Available Date' }
        });
        
        if (!validation.isValid) {
            showNotification(Object.values(validation.errors)[0], 'error');
            return;
        }
        
        appState.addProduce(formData);
        document.querySelector('.modal-overlay').remove();
        showNotification('Produce listing created successfully!', 'success');
        router.navigate('/farmer-dashboard');
    };
    
    // Export produce data
    window.exportProduceData = () => {
        const { exportToCSV } = require('../utils/ui.js');
        const produce = appState.getUserProduce();
        if (produce.length === 0) {
            showNotification('No produce data to export', 'warning');
            return;
        }
        exportToCSV(produce, 'my-produce-listings.csv');
    };
}
