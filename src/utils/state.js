// ===== APPLICATION STATE MANAGEMENT =====
// Simple state management for the prototype using localStorage

class AppState {
    constructor() {
        this.loadState();
    }
    
    loadState() {
        const saved = localStorage.getItem('agriconnect-state');
        if (saved) {
            const state = JSON.parse(saved);
            this.currentUser = state.currentUser || null;
            this.cart = state.cart || [];
            this.orders = state.orders || [];
            this.notifications = state.notifications || [];
            this.userProduce = state.userProduce || [];
            this.userProducts = state.userProducts || [];
            this.communityPosts = state.communityPosts || [];
            this.offers = state.offers || [];
        } else {
            this.resetState();
        }
    }
    
    saveState() {
        localStorage.setItem('agriconnect-state', JSON.stringify({
            currentUser: this.currentUser,
            cart: this.cart,
            orders: this.orders,
            notifications: this.notifications,
            userProduce: this.userProduce,
            userProducts: this.userProducts,
            communityPosts: this.communityPosts,
            offers: this.offers
        }));
    }
    
    resetState() {
        this.currentUser = null;
        this.cart = [];
        this.orders = [];
        this.notifications = [];
        this.userProduce = [];
        this.userProducts = [];
        this.communityPosts = [];
        this.offers = [];
        this.saveState();
    }
    
    // User authentication (mock)
    login(username, password, role) {
        // Demo: accept any credentials
        this.currentUser = {
            username,
            role,
            loginTime: new Date().toISOString()
        };
        this.saveState();
        return true;
    }
    
    logout() {
        this.currentUser = null;
        this.saveState();
    }
    
    isLoggedIn() {
        return this.currentUser !== null;
    }
    
    getCurrentUser() {
        return this.currentUser;
    }
    
    // Cart management
    addToCart(item) {
        const existing = this.cart.find(i => i.id === item.id && i.type === item.type);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.cart.push({ ...item, quantity: 1 });
        }
        this.saveState();
    }
    
    removeFromCart(itemId, type) {
        this.cart = this.cart.filter(i => !(i.id === itemId && i.type === type));
        this.saveState();
    }
    
    updateCartQuantity(itemId, type, quantity) {
        const item = this.cart.find(i => i.id === itemId && i.type === type);
        if (item) {
            item.quantity = quantity;
            if (quantity <= 0) {
                this.removeFromCart(itemId, type);
            } else {
                this.saveState();
            }
        }
    }
    
    clearCart() {
        this.cart = [];
        this.saveState();
    }
    
    getCart() {
        return this.cart;
    }
    
    getCartTotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    // Order management
    createOrder(orderData) {
        const order = {
            id: 'ORD-' + Date.now(),
            ...orderData,
            date: new Date().toISOString(),
            status: 'Confirmed'
        };
        this.orders.push(order);
        this.clearCart();
        this.saveState();
        return order;
    }
    
    getOrders() {
        return this.orders;
    }
    
    // Notifications
    addNotification(notification) {
        this.notifications.unshift({
            id: 'notif-' + Date.now(),
            ...notification,
            time: new Date().toISOString(),
            read: false
        });
        this.saveState();
    }
    
    markNotificationRead(id) {
        const notif = this.notifications.find(n => n.id === id);
        if (notif) {
            notif.read = true;
            this.saveState();
        }
    }
    
    getNotifications() {
        return this.notifications;
    }
    
    getUnreadCount() {
        return this.notifications.filter(n => !n.read).length;
    }
    
    // Produce management
    addProduce(produce) {
        const newProduce = {
            id: 'pr-' + Date.now(),
            ...produce,
            farmerId: this.currentUser.username,
            createdAt: new Date().toISOString()
        };
        this.userProduce.push(newProduce);
        this.saveState();
        return newProduce;
    }
    
    updateProduce(id, updates) {
        const produce = this.userProduce.find(p => p.id === id);
        if (produce) {
            Object.assign(produce, updates);
            this.saveState();
        }
    }
    
    deleteProduce(id) {
        this.userProduce = this.userProduce.filter(p => p.id !== id);
        this.saveState();
    }
    
    getUserProduce() {
        return this.userProduce;
    }
    
    // Product management (for vendors)
    addProduct(product) {
        const newProduct = {
            id: 'prod-' + Date.now(),
            ...product,
            vendorId: this.currentUser.username,
            createdAt: new Date().toISOString()
        };
        this.userProducts.push(newProduct);
        this.saveState();
        return newProduct;
    }
    
    updateProduct(id, updates) {
        const product = this.userProducts.find(p => p.id === id);
        if (product) {
            Object.assign(product, updates);
            this.saveState();
        }
    }
    
    deleteProduct(id) {
        this.userProducts = this.userProducts.filter(p => p.id !== id);
        this.saveState();
    }
    
    getUserProducts() {
        return this.userProducts;
    }
    
    // Community posts
    addPost(post) {
        const newPost = {
            id: 'post-' + Date.now(),
            ...post,
            author: this.currentUser.username,
            authorRole: this.currentUser.role,
            date: new Date().toISOString(),
            upvotes: 0,
            comments: []
        };
        this.communityPosts.push(newPost);
        this.saveState();
        return newPost;
    }
    
    addComment(postId, comment) {
        const post = this.communityPosts.find(p => p.id === postId);
        if (post) {
            post.comments.push({
                id: 'comment-' + Date.now(),
                author: this.currentUser.username,
                date: new Date().toISOString(),
                content: comment,
                helpful: false
            });
            this.saveState();
        }
    }
    
    upvotePost(postId) {
        const post = this.communityPosts.find(p => p.id === postId);
        if (post) {
            post.upvotes += 1;
            this.saveState();
        }
    }
    
    getPosts() {
        return this.communityPosts;
    }
    
    // Offers (vendor to farmer)
    sendOffer(offer) {
        const newOffer = {
            id: 'offer-' + Date.now(),
            ...offer,
            vendorId: this.currentUser?.username || 'vendor',
            date: new Date().toISOString(),
            status: offer.status || 'Sent'
        };
        this.offers.push(newOffer);
        this.saveState();
        return newOffer;
    }
    
    getOffers() {
        return this.offers;
    }
}

export const appState = new AppState();
