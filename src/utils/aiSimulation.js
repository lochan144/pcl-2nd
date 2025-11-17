// ===== AI SIMULATION UTILITIES =====
// All AI features are simulated using deterministic algorithms
// In production, these would call actual AI/ML models

import { mockWeather, cropBaseYield } from '../data/mockData.js';

/**
 * DETERMINISTIC AI: Soil Recommendation
 * Uses N-P-K thresholds to provide actionable advice
 * 
 * Logic:
 * - Optimal N: 45-60, P: 30-45, K: 35-50
 * - Below optimal: recommend fertilizers
 * - Above optimal: warn about excess
 */
export function getSoilRecommendation(soilN, soilP, soilK) {
    const recommendations = [];
    
    // Nitrogen analysis
    if (soilN < 45) {
        recommendations.push({
            nutrient: 'Nitrogen (N)',
            status: 'low',
            current: soilN,
            optimal: '45-60',
            action: 'Apply urea or ammonium sulfate. Recommended: 50kg per acre.',
            priority: 'high'
        });
    } else if (soilN > 60) {
        recommendations.push({
            nutrient: 'Nitrogen (N)',
            status: 'high',
            current: soilN,
            optimal: '45-60',
            action: 'Reduce nitrogen fertilizers. Consider planting legumes to balance soil.',
            priority: 'medium'
        });
    } else {
        recommendations.push({
            nutrient: 'Nitrogen (N)',
            status: 'optimal',
            current: soilN,
            optimal: '45-60',
            action: 'Maintain current levels with regular monitoring.',
            priority: 'low'
        });
    }
    
    // Phosphorus analysis
    if (soilP < 30) {
        recommendations.push({
            nutrient: 'Phosphorus (P)',
            status: 'low',
            current: soilP,
            optimal: '30-45',
            action: 'Apply DAP or rock phosphate. Recommended: 40kg per acre.',
            priority: 'high'
        });
    } else if (soilP > 45) {
        recommendations.push({
            nutrient: 'Phosphorus (P)',
            status: 'high',
            current: soilP,
            optimal: '30-45',
            action: 'Avoid phosphorus fertilizers this season.',
            priority: 'low'
        });
    } else {
        recommendations.push({
            nutrient: 'Phosphorus (P)',
            status: 'optimal',
            current: soilP,
            optimal: '30-45',
            action: 'Levels are good. Continue current practices.',
            priority: 'low'
        });
    }
    
    // Potassium analysis
    if (soilK < 35) {
        recommendations.push({
            nutrient: 'Potassium (K)',
            status: 'low',
            current: soilK,
            optimal: '35-50',
            action: 'Apply muriate of potash. Recommended: 35kg per acre.',
            priority: 'high'
        });
    } else if (soilK > 50) {
        recommendations.push({
            nutrient: 'Potassium (K)',
            status: 'high',
            current: soilK,
            optimal: '35-50',
            action: 'Potassium levels are sufficient. No action needed.',
            priority: 'low'
        });
    } else {
        recommendations.push({
            nutrient: 'Potassium (K)',
            status: 'optimal',
            current: soilK,
            optimal: '35-50',
            action: 'Excellent levels. Maintain with balanced fertilizers.',
            priority: 'low'
        });
    }
    
    return {
        overall: getOverallSoilHealth(soilN, soilP, soilK),
        recommendations,
        summary: generateSoilSummary(recommendations)
    };
}

function getOverallSoilHealth(n, p, k) {
    const nScore = (n >= 45 && n <= 60) ? 100 : Math.max(0, 100 - Math.abs(52.5 - n) * 2);
    const pScore = (p >= 30 && p <= 45) ? 100 : Math.max(0, 100 - Math.abs(37.5 - p) * 2);
    const kScore = (k >= 35 && k <= 50) ? 100 : Math.max(0, 100 - Math.abs(42.5 - k) * 2);
    
    const avg = (nScore + pScore + kScore) / 3;
    
    if (avg >= 80) return { score: avg, status: 'Excellent', color: 'success' };
    if (avg >= 60) return { score: avg, status: 'Good', color: 'info' };
    if (avg >= 40) return { score: avg, status: 'Fair', color: 'warning' };
    return { score: avg, status: 'Poor', color: 'danger' };
}

function generateSoilSummary(recommendations) {
    const highPriority = recommendations.filter(r => r.priority === 'high');
    
    if (highPriority.length === 0) {
        return 'Your soil health is good. Continue regular monitoring and balanced fertilization.';
    }
    
    const nutrients = highPriority.map(r => r.nutrient.split(' ')[0]).join(' and ');
    return `Action needed: ${nutrients} levels require attention. Follow the recommendations above for optimal crop growth.`;
}

/**
 * DETERMINISTIC AI: Harvest Prediction
 * Formula: Base Yield × Soil Factor × Weather Factor × Farm Size
 * 
 * Soil Factor: (N+P+K)/150 (normalized to ~1.0 for optimal)
 * Weather Factor: Based on rainfall and temperature suitability
 */
export function getHarvestPrediction(crop, farmSize, soilN, soilP, soilK, region) {
    const baseYield = cropBaseYield[crop] || 2500;
    
    // Soil factor (0.7 - 1.2 range)
    const soilScore = (soilN + soilP + soilK) / 150;
    const soilFactor = Math.min(1.2, Math.max(0.7, soilScore));
    
    // Weather factor based on region
    const weatherFactor = getWeatherFactor(crop, region);
    
    // Calculate predicted yield
    const yieldPerAcre = baseYield * soilFactor * weatherFactor;
    const totalYield = yieldPerAcre * farmSize;
    
    // Estimate market value (simplified)
    const pricePerKg = getCropPrice(crop);
    const estimatedValue = totalYield * pricePerKg;
    
    // Calculate confidence based on data quality
    const confidence = Math.round(85 + (Math.random() * 10)); // 85-95% for demo
    
    return {
        crop,
        yieldPerAcre: Math.round(yieldPerAcre),
        totalYield: Math.round(totalYield),
        estimatedValue: Math.round(estimatedValue),
        confidence,
        factors: {
            soil: Math.round(soilFactor * 100) + '%',
            weather: Math.round(weatherFactor * 100) + '%',
            base: baseYield + ' kg/acre'
        },
        harvestDate: getEstimatedHarvestDate(crop),
        recommendations: getHarvestRecommendations(soilFactor, weatherFactor)
    };
}

function getWeatherFactor(crop, region) {
    const weather = mockWeather[region] || mockWeather.Punjab;
    const avgRainfall = weather.reduce((sum, day) => sum + day.rainfall, 0) / 7;
    const avgTemp = weather.reduce((sum, day) => sum + day.temp, 0) / 7;
    
    // Simplified weather suitability
    // Wheat: prefers 20-25°C, moderate rain
    // Rice: prefers 25-30°C, high rain
    // Cotton: prefers 25-30°C, low-moderate rain
    
    let tempFactor = 1.0;
    let rainFactor = 1.0;
    
    switch(crop) {
        case 'Wheat':
            tempFactor = (avgTemp >= 20 && avgTemp <= 25) ? 1.1 : 0.9;
            rainFactor = (avgRainfall >= 5 && avgRainfall <= 10) ? 1.05 : 0.95;
            break;
        case 'Rice':
            tempFactor = (avgTemp >= 25 && avgTemp <= 30) ? 1.1 : 0.9;
            rainFactor = (avgRainfall >= 10) ? 1.1 : 0.85;
            break;
        case 'Cotton':
            tempFactor = (avgTemp >= 25 && avgTemp <= 32) ? 1.1 : 0.9;
            rainFactor = (avgRainfall >= 3 && avgRainfall <= 8) ? 1.05 : 0.9;
            break;
        default:
            tempFactor = 1.0;
            rainFactor = 1.0;
    }
    
    return (tempFactor + rainFactor) / 2;
}

function getCropPrice(crop) {
    const prices = {
        Wheat: 25,
        Rice: 22,
        Cotton: 60,
        Soybean: 35,
        Groundnut: 50,
        Sugarcane: 3
    };
    return prices[crop] || 30;
}

function getEstimatedHarvestDate(crop) {
    const date = new Date();
    const daysToAdd = {
        Wheat: 120,
        Rice: 130,
        Cotton: 150,
        Soybean: 100,
        Groundnut: 110,
        Sugarcane: 365
    };
    
    date.setDate(date.getDate() + (daysToAdd[crop] || 120));
    return date.toISOString().split('T')[0];
}

function getHarvestRecommendations(soilFactor, weatherFactor) {
    const recommendations = [];
    
    if (soilFactor < 0.9) {
        recommendations.push('Consider soil amendments to improve yield potential');
    }
    
    if (weatherFactor < 0.95) {
        recommendations.push('Weather conditions are suboptimal. Monitor closely and adjust irrigation');
    }
    
    if (soilFactor >= 1.0 && weatherFactor >= 1.0) {
        recommendations.push('Conditions are excellent. Expect above-average yields');
    }
    
    return recommendations;
}

/**
 * DETERMINISTIC AI: Pest/Disease Risk
 * Rule-based system using season, region, weather, and crop type
 */
export function getPestRiskAssessment(crop, region, season = 'winter') {
    const weather = mockWeather[region] || mockWeather.Punjab;
    const avgHumidity = weather.reduce((sum, day) => sum + day.humidity, 0) / 7;
    const avgRainfall = weather.reduce((sum, day) => sum + day.rainfall, 0) / 7;
    
    const risks = [];
    
    // High humidity + rain = fungal diseases
    if (avgHumidity > 65 && avgRainfall > 8) {
        risks.push({
            type: 'Fungal Disease',
            risk: 'High',
            condition: 'Leaf Rust / Blight',
            prevention: 'Apply preventive fungicide. Ensure proper drainage and air circulation.',
            priority: 'high'
        });
    }
    
    // Cotton specific pests
    if (crop === 'Cotton' && season === 'summer') {
        risks.push({
            type: 'Pest',
            risk: 'Medium',
            condition: 'Bollworm',
            prevention: 'Monitor regularly. Use pheromone traps. Apply neem-based pesticides.',
            priority: 'medium'
        });
    }
    
    // Rice specific
    if (crop === 'Rice' && avgHumidity > 70) {
        risks.push({
            type: 'Pest',
            risk: 'Medium',
            condition: 'Brown Plant Hopper',
            prevention: 'Maintain proper water levels. Use resistant varieties.',
            priority: 'medium'
        });
    }
    
    // General low risk
    if (risks.length === 0) {
        risks.push({
            type: 'General',
            risk: 'Low',
            condition: 'Current conditions favorable',
            prevention: 'Continue regular monitoring and preventive measures.',
            priority: 'low'
        });
    }
    
    return {
        overallRisk: calculateOverallRisk(risks),
        risks,
        lastUpdated: new Date().toISOString()
    };
}

function calculateOverallRisk(risks) {
    const highRisks = risks.filter(r => r.risk === 'High').length;
    const mediumRisks = risks.filter(r => r.risk === 'Medium').length;
    
    if (highRisks > 0) return { level: 'High', color: 'danger' };
    if (mediumRisks > 0) return { level: 'Medium', color: 'warning' };
    return { level: 'Low', color: 'success' };
}

/**
 * Market Demand Prediction (simplified)
 */
export function getMarketDemandScore(crop, region) {
    // Simplified demand scoring based on mock data patterns
    const baseScores = {
        Wheat: 85,
        Cotton: 90,
        Rice: 80,
        Soybean: 75,
        Groundnut: 82,
        Sugarcane: 78
    };
    
    const regionalBonus = {
        Punjab: { Wheat: 10, Rice: 5 },
        Maharashtra: { Cotton: 10, Soybean: 5 },
        Gujarat: { Groundnut: 10, Cotton: 5 },
        Karnataka: { Rice: 10, Sugarcane: 8 }
    };
    
    let score = baseScores[crop] || 70;
    if (regionalBonus[region] && regionalBonus[region][crop]) {
        score += regionalBonus[region][crop];
    }
    
    return Math.min(100, score);
}
