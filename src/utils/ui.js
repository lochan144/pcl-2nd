// ===== UI UTILITIES =====
// Helper functions for common UI operations

// Show toast notification
export function showNotification(message, type = 'info', title = '') {
    const container = document.getElementById('notifications');
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    notif.innerHTML = `
        <div class="notification-icon">${icons[type] || 'ℹ'}</div>
        <div class="notification-content">
            ${title ? `<div class="notification-title">${title}</div>` : ''}
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">✕</button>
    `;
    
    container.appendChild(notif);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        notif.style.animation = 'slideOutRight 0.3s forwards';
        setTimeout(() => notif.remove(), 300);
    }, 5000);
    
    // Manual dismiss
    notif.querySelector('.notification-close').addEventListener('click', () => {
        notif.style.animation = 'slideOutRight 0.3s forwards';
        setTimeout(() => notif.remove(), 300);
    });
}

// Format currency
export function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Format date
export function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(date);
}

// Format relative time
export function formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    if (days < 7) return `${days} days ago`;
    return formatDate(dateString);
}

// Create modal
export function createModal(title, content, footer = '') {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    overlay.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2 class="modal-title">${title}</h2>
                <button class="modal-close">✕</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
            ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal(overlay);
        }
    });
    
    // Close button
    overlay.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(overlay);
    });
    
    return overlay;
}

export function closeModal(modal) {
    modal.style.animation = 'fadeOut 0.2s forwards';
    setTimeout(() => modal.remove(), 200);
}

// Debounce function
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Generate CSV from data
export function exportToCSV(data, filename) {
    if (!data || data.length === 0) {
        showNotification('No data to export', 'warning');
        return;
    }
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => 
            headers.map(header => {
                const value = row[header];
                // Escape commas and quotes
                if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                    return `"${value.replace(/"/g, '""')}"`;
                }
                return value;
            }).join(',')
        )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('CSV file downloaded successfully', 'success');
}

// Validate form data
export function validateForm(formData, rules) {
    const errors = {};
    
    for (const [field, value] of Object.entries(formData)) {
        const rule = rules[field];
        if (!rule) continue;
        
        // Required check
        if (rule.required && (!value || value.toString().trim() === '')) {
            errors[field] = `${rule.label || field} is required`;
            continue;
        }
        
        // Min length
        if (rule.minLength && value.length < rule.minLength) {
            errors[field] = `${rule.label || field} must be at least ${rule.minLength} characters`;
            continue;
        }
        
        // Max length
        if (rule.maxLength && value.length > rule.maxLength) {
            errors[field] = `${rule.label || field} must be less than ${rule.maxLength} characters`;
            continue;
        }
        
        // Min value
        if (rule.min !== undefined && parseFloat(value) < rule.min) {
            errors[field] = `${rule.label || field} must be at least ${rule.min}`;
            continue;
        }
        
        // Max value
        if (rule.max !== undefined && parseFloat(value) > rule.max) {
            errors[field] = `${rule.label || field} must be less than ${rule.max}`;
            continue;
        }
        
        // Email validation
        if (rule.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            errors[field] = 'Please enter a valid email address';
            continue;
        }
        
        // Custom validator
        if (rule.validator && !rule.validator(value)) {
            errors[field] = rule.message || `${rule.label || field} is invalid`;
        }
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// Loading spinner
export function showLoading(container) {
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    spinner.style.margin = '2rem auto';
    container.appendChild(spinner);
    return spinner;
}

export function hideLoading(spinner) {
    if (spinner) spinner.remove();
}

// Skeleton loader
export function createSkeleton(height = '20px', width = '100%') {
    return `<div class="skeleton" style="height: ${height}; width: ${width};"></div>`;
}
