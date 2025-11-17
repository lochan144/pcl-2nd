// ===== ORDERS PAGE =====

import { appState } from '../utils/state.js';
import { formatCurrency, formatDate } from '../utils/ui.js';

export function renderOrders() {
    const orders = appState.getOrders();
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container">
                <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 2rem;">
                    📦 My Orders
                </h1>
                
                ${orders.length === 0 ? `
                    <div class="card text-center" style="padding: 4rem;">
                        <div style="font-size: 4rem; margin-bottom: 1rem;">📦</div>
                        <h3 style="margin-bottom: 1rem;">No orders yet</h3>
                        <p class="text-gray mb-lg">Your order history will appear here</p>
                        <button class="btn btn-primary" onclick="window.router.navigate('/marketplace')">
                            Start Shopping
                        </button>
                    </div>
                ` : `
                    <div class="grid gap-lg">
                        ${orders.reverse().map(order => `
                            <div class="card">
                                <div class="card-header">
                                    <div>
                                        <h3 class="font-bold">Order ${order.id}</h3>
                                        <div class="text-sm text-gray">Placed on ${formatDate(order.date)}</div>
                                    </div>
                                    <span class="badge badge-success">${order.status}</span>
                                </div>
                                
                                <div class="grid grid-cols-3 mb-md">
                                    ${order.items.map(item => `
                                        <div class="card" style="background: var(--gray-50);">
                                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">${item.image || '📦'}</div>
                                            <h4 class="font-semibold text-sm mb-sm">${item.title}</h4>
                                            <div class="text-sm text-gray">Qty: ${item.quantity}</div>
                                            <div class="font-bold text-primary">${formatCurrency(item.price * item.quantity)}</div>
                                        </div>
                                    `).join('')}
                                </div>
                                
                                <div style="border-top: 1px solid var(--gray-200); padding-top: 1rem; margin-top: 1rem;">
                                    <div class="grid grid-cols-4">
                                        <div>
                                            <div class="text-sm text-gray">Total Amount</div>
                                            <div class="font-bold text-lg text-primary">${formatCurrency(order.total)}</div>
                                        </div>
                                        <div>
                                            <div class="text-sm text-gray">Payment Method</div>
                                            <div class="font-semibold">${order.payment.toUpperCase()}</div>
                                        </div>
                                        <div>
                                            <div class="text-sm text-gray">Contact</div>
                                            <div class="font-semibold">${order.contact}</div>
                                        </div>
                                        <div>
                                            <div class="text-sm text-gray">Delivery Address</div>
                                            <div class="font-semibold text-sm">${order.address.substring(0, 50)}...</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        </div>
    `;
}
