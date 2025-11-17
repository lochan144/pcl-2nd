# 📸 AgriConnect Screenshots Guide

## How to Capture Screenshots

To document your prototype, take screenshots of these key screens:

### 1. **Landing Page** (`/`)
- Full hero section with "Farmer Demo" and "Vendor Demo" buttons
- Features showcase section
- "How It Works" for both roles

### 2. **Login Page** (`/login`)
- Role picker dropdown
- Username and password fields
- Quick login buttons

### 3. **Farmer Dashboard** (`/farmer-dashboard`)
- Farm overview card with stats
- 7-day weather forecast cards
- Soil health analysis card
- Harvest prediction card
- Pest/disease risk assessment
- Produce listings grid

### 4. **Vendor Dashboard** (`/vendor-dashboard`)
- Business overview stats
- Market insights - Trending Crops section
- Regional demand hotspots
- Product listings grid
- Targeted offers section with farmer cards

### 5. **Marketplace - Inputs Tab** (`/marketplace?tab=inputs`)
- Product cards (fertilizers, seeds, equipment)
- Search and filter controls
- Category badges

### 6. **Marketplace - Produce Tab** (`/marketplace?tab=produce`)
- Produce listings from farmers
- Organic badges
- Express interest buttons

### 7. **Shopping Cart** (`/cart`)
- Cart items with quantity controls
- Order summary sidebar
- Total calculation

### 8. **Checkout Modal**
- Order summary
- Delivery address form
- Payment method selection

### 9. **Order Confirmation**
- Success modal with order ID
- Order details
- Confirmation message

### 10. **Community Hub** (`/community`)
- Category buttons
- Post list with upvotes
- Create post button

### 11. **Post Detail Modal**
- Full post content
- Comments section
- Add comment form

### 12. **Notifications** (`/notifications`)
- Notification list
- Different types (AI alert, order, offer)
- Read/unread badges

### 13. **Profile Page** (`/profile`)
- User information
- Demo settings
- Activity statistics

### 14. **Mobile View**
- Any page on mobile screen size (< 768px)
- Hamburger menu
- Responsive grid

## Screenshot Storage

Create a `screenshots/` folder in the project root:

```
pcl-2nd/
├── screenshots/
│   ├── landing.png
│   ├── login.png
│   ├── farmer-dashboard.png
│   ├── vendor-dashboard.png
│   ├── marketplace-inputs.png
│   ├── marketplace-produce.png
│   ├── cart.png
│   ├── checkout.png
│   ├── order-confirmation.png
│   ├── community.png
│   ├── post-detail.png
│   ├── notifications.png
│   ├── profile.png
│   └── mobile-view.png
```

## Quick Screenshot Tips

### For Windows:
- **Full Screen**: `Win + Print Screen` (saved to Pictures/Screenshots)
- **Snipping Tool**: `Win + Shift + S` (select area)
- **Browser DevTools**: F12 → Toggle device toolbar for mobile view

### For Best Results:
1. Use browser zoom at 100%
2. Clear any demo notifications before capturing
3. For mobile screenshots, use Chrome DevTools device mode
4. Capture both light interactions (hover states) and completed actions
5. Show different data in each screenshot for variety

## Recommended Browser

Use **Chrome** or **Edge** for best screenshot quality:
- Full HD resolution (1920x1080)
- DevTools for mobile emulation
- Screenshot extension for full-page captures

## GIF Recordings (Optional)

For interactive demos, consider recording GIFs of:
1. Complete farmer journey (login → dashboard → marketplace → checkout)
2. Vendor sending targeted offer
3. Creating and posting in community
4. Cart to checkout flow
5. AI insights updating when farm data changes

Tools: **ScreenToGif** (Windows) or **LICEcap** (cross-platform)

---

## Current Status

Screenshots should be taken while the app is running at:
**http://localhost:3000**

The prototype is fully functional and ready to be documented with visual assets!
