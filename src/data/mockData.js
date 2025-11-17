// ===== MOCK DATA FOR PROTOTYPE =====
// This file contains all deterministic mock data used throughout the prototype
// In production, this would be replaced with API calls

export const mockFarmers = [
    {
        id: 'f1',
        username: 'farmer1',
        name: 'Rajesh Kumar',
        farmName: 'Green Valley Farm',
        region: 'Punjab',
        size: 25,
        crops: ['Wheat', 'Rice'],
        soilN: 45,
        soilP: 30,
        soilK: 35,
        rating: 4.5,
        phone: '+91-98765-43210',
        email: 'rajesh@example.com'
    },
    {
        id: 'f2',
        username: 'farmer2',
        name: 'Priya Sharma',
        farmName: 'Sunrise Orchards',
        region: 'Maharashtra',
        size: 40,
        crops: ['Cotton', 'Soybean'],
        soilN: 50,
        soilP: 25,
        soilK: 40,
        rating: 4.8,
        phone: '+91-98765-43211',
        email: 'priya@example.com'
    },
    {
        id: 'f3',
        username: 'farmer3',
        name: 'Amit Patel',
        farmName: 'Golden Harvest',
        region: 'Gujarat',
        size: 30,
        crops: ['Groundnut', 'Cotton'],
        soilN: 40,
        soilP: 35,
        soilK: 30,
        rating: 4.3,
        phone: '+91-98765-43212',
        email: 'amit@example.com'
    },
    {
        id: 'f4',
        username: 'farmer4',
        name: 'Lakshmi Reddy',
        farmName: 'Heritage Fields',
        region: 'Karnataka',
        size: 50,
        crops: ['Rice', 'Sugarcane'],
        soilN: 55,
        soilP: 40,
        soilK: 45,
        rating: 4.9,
        phone: '+91-98765-43213',
        email: 'lakshmi@example.com'
    }
];

export const mockVendors = [
    {
        id: 'v1',
        username: 'vendor1',
        name: 'Agrotech Solutions',
        businessName: 'Agrotech Solutions Pvt Ltd',
        region: 'Delhi',
        rating: 4.6,
        category: 'Seeds & Fertilizers',
        phone: '+91-11-2345-6789',
        email: 'contact@agrotech.com'
    },
    {
        id: 'v2',
        username: 'vendor2',
        name: 'FarmEquip India',
        businessName: 'FarmEquip India Ltd',
        region: 'Mumbai',
        rating: 4.7,
        category: 'Equipment & Machinery',
        phone: '+91-22-3456-7890',
        email: 'sales@farmequip.com'
    },
    {
        id: 'v3',
        username: 'vendor3',
        name: 'BioGrow Organics',
        businessName: 'BioGrow Organic Products',
        region: 'Bangalore',
        rating: 4.8,
        category: 'Organic Inputs',
        phone: '+91-80-4567-8901',
        email: 'info@biogrow.com'
    }
];

export const mockProducts = [
    {
        id: 'p1',
        vendorId: 'v1',
        title: 'NPK Fertilizer 19-19-19',
        description: 'Balanced NPK fertilizer suitable for all crops. Improves overall plant health and yield.',
        category: 'Fertilizers',
        price: 850,
        unit: '50kg bag',
        stock: 500,
        deliveryOptions: ['Home Delivery', 'Pickup'],
        region: 'All India',
        image: '🌾'
    },
    {
        id: 'p2',
        vendorId: 'v1',
        title: 'Hybrid Wheat Seeds',
        description: 'High-yield hybrid wheat seeds resistant to common diseases. Suitable for Punjab, Haryana regions.',
        category: 'Seeds',
        price: 1200,
        unit: '10kg',
        stock: 200,
        deliveryOptions: ['Home Delivery'],
        region: 'North India',
        image: '🌱'
    },
    {
        id: 'p3',
        vendorId: 'v2',
        title: 'Rotary Tiller',
        description: 'Heavy-duty rotary tiller for soil preparation. Suitable for tractors 35-50 HP.',
        category: 'Equipment',
        price: 45000,
        unit: 'piece',
        stock: 15,
        deliveryOptions: ['Pickup', 'Installation Available'],
        region: 'Pan India',
        image: '🚜'
    },
    {
        id: 'p4',
        vendorId: 'v2',
        title: 'Drip Irrigation Kit',
        description: 'Complete drip irrigation system for 1 acre. Includes pipes, drippers, and filters.',
        category: 'Irrigation',
        price: 28000,
        unit: '1 acre kit',
        stock: 30,
        deliveryOptions: ['Home Delivery', 'Installation Available'],
        region: 'All India',
        image: '💧'
    },
    {
        id: 'p5',
        vendorId: 'v3',
        title: 'Organic Compost',
        description: 'Premium quality organic compost. Rich in nutrients and beneficial microorganisms.',
        category: 'Organic',
        price: 400,
        unit: '50kg bag',
        stock: 1000,
        deliveryOptions: ['Home Delivery', 'Pickup'],
        region: 'South India',
        image: '♻️'
    },
    {
        id: 'p6',
        vendorId: 'v3',
        title: 'Neem Oil Pesticide',
        description: 'Natural neem-based pesticide. Effective against pests without harmful chemicals.',
        category: 'Pesticides',
        price: 650,
        unit: '5 liter',
        stock: 150,
        deliveryOptions: ['Home Delivery'],
        region: 'All India',
        image: '🍃'
    }
];

export const mockProduce = [
    {
        id: 'pr1',
        farmerId: 'f1',
        crop: 'Wheat',
        quantity: 5000,
        unit: 'kg',
        price: 25,
        priceUnit: 'per kg',
        availableDate: '2025-11-25',
        location: 'Punjab',
        quality: 'Grade A',
        organic: false
    },
    {
        id: 'pr2',
        farmerId: 'f2',
        crop: 'Cotton',
        quantity: 3000,
        unit: 'kg',
        price: 60,
        priceUnit: 'per kg',
        availableDate: '2025-11-30',
        location: 'Maharashtra',
        quality: 'Premium',
        organic: true
    }
];

// Weather data by region (7-day forecast)
export const mockWeather = {
    Punjab: [
        { day: 'Mon', temp: 22, condition: 'Sunny', rainfall: 0, humidity: 45 },
        { day: 'Tue', temp: 24, condition: 'Partly Cloudy', rainfall: 0, humidity: 50 },
        { day: 'Wed', temp: 23, condition: 'Cloudy', rainfall: 5, humidity: 60 },
        { day: 'Thu', temp: 21, condition: 'Rainy', rainfall: 15, humidity: 75 },
        { day: 'Fri', temp: 20, condition: 'Rainy', rainfall: 20, humidity: 80 },
        { day: 'Sat', temp: 22, condition: 'Partly Cloudy', rainfall: 2, humidity: 55 },
        { day: 'Sun', temp: 25, condition: 'Sunny', rainfall: 0, humidity: 40 }
    ],
    Maharashtra: [
        { day: 'Mon', temp: 28, condition: 'Sunny', rainfall: 0, humidity: 50 },
        { day: 'Tue', temp: 29, condition: 'Sunny', rainfall: 0, humidity: 48 },
        { day: 'Wed', temp: 30, condition: 'Partly Cloudy', rainfall: 0, humidity: 52 },
        { day: 'Thu', temp: 28, condition: 'Cloudy', rainfall: 3, humidity: 65 },
        { day: 'Fri', temp: 27, condition: 'Rainy', rainfall: 10, humidity: 70 },
        { day: 'Sat', temp: 26, condition: 'Partly Cloudy', rainfall: 1, humidity: 58 },
        { day: 'Sun', temp: 28, condition: 'Sunny', rainfall: 0, humidity: 50 }
    ],
    Gujarat: [
        { day: 'Mon', temp: 30, condition: 'Sunny', rainfall: 0, humidity: 35 },
        { day: 'Tue', temp: 31, condition: 'Sunny', rainfall: 0, humidity: 38 },
        { day: 'Wed', temp: 32, condition: 'Sunny', rainfall: 0, humidity: 40 },
        { day: 'Thu', temp: 30, condition: 'Partly Cloudy', rainfall: 0, humidity: 45 },
        { day: 'Fri', temp: 29, condition: 'Cloudy', rainfall: 2, humidity: 50 },
        { day: 'Sat', temp: 28, condition: 'Partly Cloudy', rainfall: 0, humidity: 42 },
        { day: 'Sun', temp: 30, condition: 'Sunny', rainfall: 0, humidity: 38 }
    ],
    Karnataka: [
        { day: 'Mon', temp: 26, condition: 'Partly Cloudy', rainfall: 2, humidity: 60 },
        { day: 'Tue', temp: 27, condition: 'Cloudy', rainfall: 5, humidity: 65 },
        { day: 'Wed', temp: 25, condition: 'Rainy', rainfall: 12, humidity: 75 },
        { day: 'Thu', temp: 24, condition: 'Rainy', rainfall: 18, humidity: 80 },
        { day: 'Fri', temp: 25, condition: 'Cloudy', rainfall: 8, humidity: 70 },
        { day: 'Sat', temp: 26, condition: 'Partly Cloudy', rainfall: 3, humidity: 62 },
        { day: 'Sun', temp: 27, condition: 'Sunny', rainfall: 0, humidity: 55 }
    ]
};

// Base yield per crop (kg per acre) under optimal conditions
export const cropBaseYield = {
    Wheat: 3000,
    Rice: 3500,
    Cotton: 1500,
    Soybean: 2000,
    Groundnut: 2200,
    Sugarcane: 35000
};

// Market insights - supply/demand mock data
export const marketInsights = {
    trendingCrops: [
        { crop: 'Wheat', demand: 85, supply: 70, price: 25, trend: 'up' },
        { crop: 'Cotton', demand: 90, supply: 65, price: 60, trend: 'up' },
        { crop: 'Rice', demand: 80, supply: 75, price: 22, trend: 'stable' },
        { crop: 'Soybean', demand: 75, supply: 80, price: 35, trend: 'down' }
    ],
    regionalDemand: [
        { region: 'Punjab', crop: 'Wheat', score: 92 },
        { region: 'Maharashtra', crop: 'Cotton', score: 88 },
        { region: 'Gujarat', crop: 'Groundnut', score: 85 },
        { region: 'Karnataka', crop: 'Rice', score: 80 }
    ]
};

// Community posts
export const mockPosts = [
    {
        id: 'post1',
        category: 'Best Practices',
        title: 'Effective drip irrigation tips for summer',
        author: 'Rajesh Kumar',
        authorRole: 'Farmer',
        date: '2025-11-15',
        content: 'I have been using drip irrigation for 3 years now. Here are some tips that helped me save 40% water...',
        upvotes: 24,
        comments: 8
    },
    {
        id: 'post2',
        category: 'Market Trends',
        title: 'Cotton prices expected to rise in December',
        author: 'Market Analyst',
        authorRole: 'Expert',
        date: '2025-11-16',
        content: 'Based on recent export data and domestic demand, cotton prices are likely to increase by 10-15% next month...',
        upvotes: 35,
        comments: 12
    },
    {
        id: 'post3',
        category: 'Pest Management',
        title: 'Natural pest control methods that work',
        author: 'Priya Sharma',
        authorRole: 'Farmer',
        date: '2025-11-14',
        content: 'Sharing my experience with neem-based solutions and companion planting to reduce pest attacks...',
        upvotes: 18,
        comments: 5
    }
];

export const postComments = {
    post1: [
        { id: 'c1', author: 'Amit Patel', date: '2025-11-15', content: 'Very helpful! What brand of drip system do you use?', helpful: true },
        { id: 'c2', author: 'Lakshmi Reddy', date: '2025-11-16', content: 'I saw 35% water savings with similar setup. Great advice!', helpful: false }
    ]
};

// Notifications templates
export const mockNotifications = [
    {
        id: 'n1',
        type: 'ai-alert',
        title: 'Weather Alert',
        message: 'Heavy rainfall expected in your region in next 48 hours',
        time: '2 hours ago',
        read: false
    },
    {
        id: 'n2',
        type: 'order',
        title: 'Order Confirmed',
        message: 'Your order #ORD-1234 has been confirmed',
        time: '1 day ago',
        read: false
    },
    {
        id: 'n3',
        type: 'offer',
        title: 'New Offer',
        message: 'Agrotech Solutions sent you a special offer',
        time: '2 days ago',
        read: true
    }
];
