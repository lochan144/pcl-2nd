// ===== ROUTER =====
// Simple client-side router for navigation

class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        
        // Handle browser back/forward
        window.addEventListener('popstate', () => {
            this.loadRoute(window.location.hash.slice(1) || '/');
        });
    }
    
    register(path, handler) {
        this.routes[path] = handler;
    }
    
    navigate(path) {
        window.location.hash = path;
        this.loadRoute(path);
    }
    
    loadRoute(path) {
        // Extract path and query params
        const [routePath, queryString] = path.split('?');
        
        // Parse query parameters
        const params = {};
        if (queryString) {
            queryString.split('&').forEach(param => {
                const [key, value] = param.split('=');
                params[decodeURIComponent(key)] = decodeURIComponent(value);
            });
        }
        
        const handler = this.routes[routePath];
        if (handler) {
            this.currentRoute = routePath;
            handler(params);
        } else {
            // Try to find a matching dynamic route
            const dynamicRoute = this.findDynamicRoute(routePath);
            if (dynamicRoute) {
                this.currentRoute = routePath;
                dynamicRoute.handler({ ...dynamicRoute.params, ...params });
            } else {
                console.warn('Route not found:', routePath);
                this.navigate('/');
            }
        }
    }
    
    findDynamicRoute(path) {
        const pathParts = path.split('/').filter(p => p);
        
        for (const [route, handler] of Object.entries(this.routes)) {
            const routeParts = route.split('/').filter(p => p);
            
            if (pathParts.length !== routeParts.length) continue;
            
            const params = {};
            let match = true;
            
            for (let i = 0; i < routeParts.length; i++) {
                if (routeParts[i].startsWith(':')) {
                    // Dynamic segment
                    params[routeParts[i].slice(1)] = pathParts[i];
                } else if (routeParts[i] !== pathParts[i]) {
                    match = false;
                    break;
                }
            }
            
            if (match) {
                return { handler, params };
            }
        }
        
        return null;
    }
    
    getCurrentRoute() {
        return this.currentRoute;
    }
}

export const router = new Router();
