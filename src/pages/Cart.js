// ===== CART & CHECKOUT PAGE =====

import { appState } from '../utils/state.js';
import { router } from '../utils/router.js';
import { showNotification, formatCurrency, createModal } from '../utils/ui.js';

export function renderCart() {
    const cart = appState.getCart();
    const total = appState.getCartTotal();
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container">
                <div style="max-width: 900px; margin: 0 auto;">
                    <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 2rem;">
                        🛒 Shopping Cart
                    </h1>
                    
                    ${cart.length === 0 ? `
                        <div class="card text-center" style="padding: 4rem;">
                            <div style="font-size: 4rem; margin-bottom: 1rem;">🛒</div>
                            <h3 style="margin-bottom: 1rem;">Your cart is empty</h3>
                            <p class="text-gray mb-lg">Add items from the marketplace to get started</p>
                            <button class="btn btn-primary" onclick="window.router.navigate('/marketplace')">
                                Browse Marketplace
                            </button>
                        </div>
                    ` : `
                        <div class="grid grid-cols-3 gap-lg">
                            <!-- Cart Items -->
                            <div style="grid-column: span 2;">
                                <div class="card">
                                    <h2 class="card-title mb-lg">Items (${cart.length})</h2>
                                    ${cart.map(item => `
                                        <div class="card mb-md" style="background: var(--gray-50);">
                                            <div style="display: flex; gap: 1rem;">
                                                <div style="font-size: 3rem;">${item.image || '📦'}</div>
                                                <div style="flex: 1;">
                                                    <h3 class="font-bold mb-sm">${item.title}</h3>
                                                    <div class="text-sm text-gray mb-md">${item.unit}</div>
                                                    <div class="font-bold text-primary">${formatCurrency(item.price)} × ${item.quantity}</div>
                                                </div>
                                                <div style="text-align: right;">
                                                    <div class="font-bold text-lg mb-md">${formatCurrency(item.price * item.quantity)}</div>
                                                    <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem;">
                                                        <button class="btn btn-sm btn-ghost" onclick="updateQuantity('${item.id}', '${item.type}', ${item.quantity - 1})">−</button>
                                                        <span class="font-semibold">${item.quantity}</span>
                                                        <button class="btn btn-sm btn-ghost" onclick="updateQuantity('${item.id}', '${item.type}', ${item.quantity + 1})">+</button>
                                                    </div>
                                                    <button class="btn btn-sm btn-danger" onclick="removeFromCart('${item.id}', '${item.type}')">
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <!-- Order Summary -->
                            <div>
                                <div class="card" style="position: sticky; top: 100px;">
                                    <h2 class="card-title mb-lg">Order Summary</h2>
                                    
                                    <div style="margin-bottom: 1rem;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <span class="text-gray">Subtotal</span>
                                            <span class="font-semibold">${formatCurrency(total)}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <span class="text-gray">Tax (0%)</span>
                                            <span class="font-semibold">${formatCurrency(0)}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <span class="text-gray">Delivery</span>
                                            <span class="font-semibold text-success">FREE</span>
                                        </div>
                                    </div>
                                    
                                    <div style="border-top: 2px solid var(--gray-200); padding-top: 1rem; margin-bottom: 1.5rem;">
                                        <div style="display: flex; justify-content: space-between; align-items: center;">
                                            <span class="font-bold text-lg">Total</span>
                                            <span class="font-bold text-2xl text-primary">${formatCurrency(total)}</span>
                                        </div>
                                    </div>
                                    
                                    <button class="btn btn-primary btn-lg" style="width: 100%;" onclick="proceedToCheckout()">
                                        Proceed to Checkout
                                    </button>
                                    
                                    <button class="btn btn-ghost" style="width: 100%; margin-top: 0.5rem;" onclick="window.router.navigate('/marketplace')">
                                        Continue Shopping
                                    </button>
                                </div>
                            </div>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
}

export function initCart() {
    window.updateQuantity = (itemId, type, newQuantity) => {
        appState.updateCartQuantity(itemId, type, newQuantity);
        router.navigate('/cart');
    };
    
    window.removeFromCart = (itemId, type) => {
        appState.removeFromCart(itemId, type);
        showNotification('Item removed from cart', 'info');
        router.navigate('/cart');
    };
    
    window.proceedToCheckout = () => {
        const cart = appState.getCart();
        const total = appState.getCartTotal();
        
        createModal(
            '✅ Checkout',
            `
                <div class="mb-lg">
                    <h3 class="font-semibold mb-md">Order Summary</h3>
                    ${cart.map(item => `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span>${item.title} × ${item.quantity}</span>
                            <span class="font-semibold">${formatCurrency(item.price * item.quantity)}</span>
                        </div>
                    `).join('')}
                    <div style="border-top: 1px solid var(--gray-200); margin-top: 1rem; padding-top: 1rem; display: flex; justify-content: space-between;">
                        <span class="font-bold">Total</span>
                        <span class="font-bold text-primary text-xl">${formatCurrency(total)}</span>
                    </div>
                </div>
                
                <form id="checkoutForm">
                    <div class="form-group">
                        <label class="form-label">Delivery Address</label>
                        <textarea class="form-textarea" id="deliveryAddress" required rows="3" placeholder="Enter your full delivery address..."></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Payment Method</label>
                        <select class="form-select" id="paymentMethod" required>
                            <option value="">Select payment method...</option>
                            <option value="cod">Cash on Delivery</option>
                            <option value="online">Online Payment (Demo)</option>
                            <option value="upi">UPI (Demo)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Contact Number</label>
                        <input type="tel" class="form-input" id="contactNumber" required placeholder="+91-XXXXX-XXXXX">
                    </div>
                </form>
                
                <div style="background: var(--primary-light); padding: 1rem; border-radius: var(--radius-md); margin-top: 1rem;">
                    <div class="text-sm">
                        <strong>Note:</strong> This is a prototype. No actual payment will be processed.
                    </div>
                </div>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="confirmOrder()">Place Order</button>
            `
        );
    };
    
    window.confirmOrder = () => {
        const address = document.getElementById('deliveryAddress').value;
        const payment = document.getElementById('paymentMethod').value;
        const contact = document.getElementById('contactNumber').value;
        
        if (!address || !payment || !contact) {
            showNotification('Please fill all required fields', 'error');
            return;
        }
        
        const cart = appState.getCart();
        const total = appState.getCartTotal();
        
        const order = appState.createOrder({
            items: cart,
            total,
            address,
            payment,
            contact
        });
        
        document.querySelector('.modal-overlay').remove();
        
        // Show success message
        createModal(
            '🎉 Order Placed Successfully!',
            `
                <div class="text-center">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
                    <h3 class="font-bold text-xl mb-md">Thank you for your order!</h3>
                    <p class="text-gray mb-lg">Your order has been confirmed and will be processed shortly.</p>
                    
                    <div class="card" style="background: var(--gray-50); text-align: left; margin-bottom: 1.5rem;">
                        <div class="grid grid-cols-2 gap-md">
                            <div>
                                <div class="text-sm text-gray">Order ID</div>
                                <div class="font-bold">${order.id}</div>
                            </div>
                            <div>
                                <div class="text-sm text-gray">Total Amount</div>
                                <div class="font-bold text-primary">${formatCurrency(order.total)}</div>
                            </div>
                            <div>
                                <div class="text-sm text-gray">Status</div>
                                <div><span class="badge badge-success">${order.status}</span></div>
                            </div>
                            <div>
                                <div class="text-sm text-gray">Payment</div>
                                <div class="font-semibold">${order.payment.toUpperCase()}</div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="background: var(--primary-light); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1rem;">
                        <div class="text-sm">
                            📧 A confirmation email has been sent to your registered email address.
                        </div>
                    </div>
                </div>
            `,
            `
                <button class="btn btn-outline" onclick="this.closest('.modal-overlay').remove(); window.router.navigate('/orders')">View Orders</button>
                <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove(); window.router.navigate('/marketplace')">Continue Shopping</button>
            `
        );
        
        // Add notification
        appState.addNotification({
            type: 'success',
            title: 'Order Confirmed',
            message: `Your order ${order.id} has been placed successfully`
        });
    };
}
