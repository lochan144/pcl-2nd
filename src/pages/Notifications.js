// ===== NOTIFICATIONS PAGE =====

import { appState } from '../utils/state.js';
import { formatRelativeTime } from '../utils/ui.js';

export function renderNotifications() {
    const notifications = appState.getNotifications();
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container" style="max-width: 800px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                    <h1 style="font-size: 2rem; font-weight: 700;">
                        🔔 Notifications
                    </h1>
                    ${notifications.filter(n => !n.read).length > 0 ? `
                        <button class="btn btn-outline btn-sm" onclick="markAllRead()">
                            Mark all as read
                        </button>
                    ` : ''}
                </div>
                
                ${notifications.length === 0 ? `
                    <div class="card text-center" style="padding: 4rem;">
                        <div style="font-size: 4rem; margin-bottom: 1rem;">🔔</div>
                        <h3 style="margin-bottom: 1rem;">No notifications</h3>
                        <p class="text-gray">You're all caught up!</p>
                    </div>
                ` : `
                    <div class="grid gap-md">
                        ${notifications.map(notif => `
                            <div class="card ${notif.read ? 'opacity-60' : ''}" style="border-left: 4px solid var(--${getNotifColor(notif.type)});">
                                <div style="display: flex; gap: 1rem;">
                                    <div style="font-size: 2rem;">${getNotifIcon(notif.type)}</div>
                                    <div style="flex: 1;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <h3 class="font-bold">${notif.title}</h3>
                                            ${!notif.read ? '<span class="badge badge-primary">New</span>' : ''}
                                        </div>
                                        <p class="text-gray mb-sm">${notif.message}</p>
                                        <div class="text-sm text-gray">${formatRelativeTime(notif.time)}</div>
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

function getNotifIcon(type) {
    const icons = {
        'ai-alert': '⚠️',
        'order': '📦',
        'offer': '🎁',
        'info': 'ℹ️',
        'success': '✅'
    };
    return icons[type] || '🔔';
}

function getNotifColor(type) {
    const colors = {
        'ai-alert': 'warning',
        'order': 'info',
        'offer': 'success',
        'info': 'info',
        'success': 'success'
    };
    return colors[type] || 'primary';
}

export function initNotifications() {
    window.markAllRead = () => {
        const notifications = appState.getNotifications();
        notifications.forEach(n => {
            if (!n.read) {
                appState.markNotificationRead(n.id);
            }
        });
        window.location.reload();
    };
}
