# AgriConnect - Interactive MVP Prototype

**Smart Agriculture Marketplace & AI-Powered Insights Platform**

> 🎯 **Prototype Mode** - This is a fully interactive demonstration with mock data. No real authentication, backend, or image upload features are included.

---

## 📋 Overview

AgriConnect is a comprehensive interactive prototype demonstrating a smart agriculture platform that connects farmers and vendors. The prototype showcases all user journeys and features from the SRS using deterministic AI simulations and client-side mock data.

### ✨ Key Features

- **Dual User Roles**: Complete workflows for both Farmers and Vendors
- **AI-Powered Insights**: Weather forecasts, soil recommendations, harvest predictions, and pest risk assessments
- **Unified Marketplace**: Buy/sell farm inputs and produce
- **Community Hub**: Forum-style discussions with posts and comments
- **Interactive Dashboard**: Role-specific dashboards with rich visualizations
- **Responsive Design**: Mobile-first, beautiful UI with smooth animations

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎮 How to Use the Prototype

### 1. **Landing Page**
   - View platform features and how it works
   - Click "Farmer Demo" or "Vendor Demo" to get started

### 2. **Login / Role Picker**
   - Select your role (Farmer or Vendor)
   - Enter any credentials or use: `demo / demo`
   - Or use quick login buttons

### 3. **Explore User Journeys**

#### 👨‍🌾 **As a Farmer:**
   - View farm overview and soil health analysis
   - Get AI insights: weather, soil recommendations, harvest predictions
   - Manage farm details (edit N-P-K values)
   - Create produce listings for marketplace
   - Browse and purchase farm inputs from vendors
   - Participate in community discussions

#### 🏪 **As a Vendor:**
   - View business overview and statistics
   - Explore market insights with trending crops and demand data
   - Add/manage product listings (seeds, fertilizers, equipment)
   - Filter and send targeted offers to farmers
   - Browse and purchase produce from farmers
   - Export product data to CSV

#### 🛒 **Both Roles:**
   - Use marketplace with search and filters
   - Add items to cart and simulate checkout
   - View order history
   - Access community hub
   - Manage notifications
   - Switch roles or reset demo data in profile

---

## 📁 Project Structure

```
pcl-2nd/
├── index.html                 # Main HTML entry point
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── styles/
│   └── main.css              # Complete styling (responsive, animations)
└── src/
    ├── main.js               # Application entry point & routing
    ├── components/
    │   └── Navbar.js         # Navigation component
    ├── pages/
    │   ├── Landing.js        # Landing/home page
    │   ├── Login.js          # Login/role picker
    │   ├── FarmerDashboard.js
    │   ├── VendorDashboard.js
    │   ├── Marketplace.js    # Products & produce marketplace
    │   ├── CommunityHub.js   # Forum/discussions
    │   ├── Cart.js           # Shopping cart & checkout
    │   ├── Orders.js         # Order history
    │   ├── Notifications.js  # Notification center
    │   └── Profile.js        # User profile & settings
    ├── data/
    │   └── mockData.js       # All mock datasets
    └── utils/
        ├── state.js          # Application state management (localStorage)
        ├── router.js         # Client-side routing
        ├── ui.js             # UI utilities (notifications, modals, etc.)
        └── aiSimulation.js   # Deterministic AI logic
```

---

## 🤖 AI Simulation Details

All AI features are **deterministic and rule-based** for demo purposes:

### 1. **Soil Recommendation**
   - **Logic**: Compares N-P-K values against optimal ranges (N: 45-60, P: 30-45, K: 35-50)
   - **Output**: Nutrient status, actionable recommendations, overall soil health score

### 2. **Harvest Prediction**
   - **Formula**: `Base Yield × Soil Factor × Weather Factor × Farm Size`
   - Soil Factor: Normalized from N+P+K values
   - Weather Factor: Based on temperature and rainfall suitability for crop
   - **Output**: Total yield estimate, value prediction, confidence score

### 3. **Pest/Disease Risk**
   - **Logic**: Rule-based using humidity, rainfall, crop type, and season
   - **Output**: Risk level, specific threats, prevention measures

### 4. **Market Insights**
   - **Logic**: Pre-defined demand/supply scores with regional bonuses
   - **Output**: Trending crops, demand scores, price trends

**Location in code**: `src/utils/aiSimulation.js`

---

## 💾 Mock Data

### Included Datasets:
- **4 Demo Farmers** with farm details, crops, and soil data
- **3 Demo Vendors** with business information
- **6 Product Listings** (seeds, fertilizers, equipment)
- **2 Initial Produce Listings**
- **7-Day Weather Data** for 4 regions (Punjab, Maharashtra, Gujarat, Karnataka)
- **Base Crop Yields** for 6 crops
- **Market Insights** with demand/supply data
- **3 Community Posts** with comments

**Location**: `src/data/mockData.js`

### Data Persistence:
- All user actions (cart, orders, posts, listings) are stored in **localStorage**
- Data persists across browser sessions
- Reset anytime from Profile → "Reset Demo Data"

---

## 🎨 Features Showcase

### ✅ Implemented Features

| Feature | Description | Status |
|---------|-------------|--------|
| **Fake Login** | Role picker with demo credentials | ✅ |
| **Farmer Dashboard** | Farm overview, AI insights, produce listings | ✅ |
| **Vendor Dashboard** | Business overview, market insights, product manager | ✅ |
| **Marketplace** | Dual tabs (Inputs/Produce), filters, cart | ✅ |
| **Cart & Checkout** | Full shopping flow with simulated orders | ✅ |
| **Community Hub** | Posts, comments, upvotes, categories | ✅ |
| **AI Weather** | 7-day forecast by region | ✅ |
| **AI Soil Analysis** | N-P-K recommendations | ✅ |
| **AI Harvest Prediction** | Yield and value estimates | ✅ |
| **AI Pest Risk** | Disease/pest warnings | ✅ |
| **Market Insights** | Trending crops, demand data | ✅ |
| **Targeted Offers** | Vendor → Farmer offer system | ✅ |
| **Notifications** | In-app alerts and notification center | ✅ |
| **CSV Export** | Download produce/product listings | ✅ |
| **Responsive Design** | Mobile-first, adaptive layout | ✅ |
| **Micro-interactions** | Smooth animations, hover states | ✅ |

### ❌ Excluded (As Per Requirements)

- Real authentication/backend
- Database integration
- Admin panel
- Image upload controls
- Payment processing

---

## 📸 Screenshots

### Landing Page
![Landing](screenshots/landing.png) *(Hero section with CTAs)*

### Farmer Dashboard
![Farmer Dashboard](screenshots/farmer-dashboard.png) *(AI insights, weather, soil analysis)*

### Vendor Dashboard
![Vendor Dashboard](screenshots/vendor-dashboard.png) *(Market insights, trending crops)*

### Marketplace
![Marketplace](screenshots/marketplace.png) *(Product listings with filters)*

### Community Hub
![Community](screenshots/community.png) *(Forum-style discussions)*

---

## 🔧 Developer Notes

### Replacing Mock Endpoints Later

The prototype is designed for easy backend integration:

1. **State Management** (`src/utils/state.js`):
   - Replace `localStorage` operations with API calls
   - Methods like `addProduce()`, `createOrder()` map directly to endpoints

2. **AI Simulations** (`src/utils/aiSimulation.js`):
   - Replace deterministic functions with actual ML model API calls
   - Maintain the same input/output structure

3. **Mock Data** (`src/data/mockData.js`):
   - Replace with API fetch calls
   - Update imports across pages

4. **Authentication**:
   - Add JWT token management in `appState.login()`
   - Implement protected route middleware

### Modular Component Structure

All pages are self-contained modules with:
- `render[Page]()` - Returns HTML string
- `init[Page]()` - Initializes event listeners and functionality

This makes it easy to convert to a framework like React/Vue later.

---

## 🎯 Acceptance Criteria Checklist

✅ Farmer and Vendor dashboards accessible via fake login  
✅ Farmer can add/edit farm details and create produce listings  
✅ Vendor can add product listings visible in marketplace  
✅ Vendor can filter farmers and send targeted offers  
✅ Marketplace supports add-to-cart and simulated checkout  
✅ Community hub allows posting and commenting  
✅ No real auth, database, admin panel, or image uploads  
✅ UI is responsive, visually polished, with micro-interactions  
✅ Demo banner visible on all pages  
✅ All interactions modify local state immediately  

---

## 🛠️ Technologies Used

- **Vite** - Fast build tool and dev server
- **Vanilla JavaScript** (ES6+) - No framework dependencies
- **CSS3** - Custom design system with CSS variables
- **LocalStorage** - Client-side data persistence
- **Client-side Routing** - Hash-based SPA navigation

---

## 📞 Support & Feedback

This is a **prototype/demo** built for demonstration purposes. For questions or feedback:

- Review the code comments for detailed logic explanations
- Check `src/utils/aiSimulation.js` for AI simulation formulas
- See `src/data/mockData.js` for all mock datasets

---

## 📝 License

MIT License - Free to use and modify for demonstration purposes.

---

**Built with ❤️ for the Agriculture Community**

*AgriConnect Prototype v1.0 - November 2025*
