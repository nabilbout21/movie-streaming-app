// Router - Hash-based routing
const Router = {
    routes: {},

    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    },

    register(path, handler) {
        this.routes[path] = handler;
    },

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const [path, ...rest] = hash.split('/').filter(Boolean);

        if (!path || path === '') {
            this.routes['/']?.();
        } else if (path === 'search') {
            const params = new URLSearchParams(window.location.hash.split('?')[1]);
            this.routes['/search']?.(params);
        } else if (path === 'movie') {
            const id = rest[0];
            this.routes['/movie']?.(id);
        } else if (path === 'dow') {
            const id = rest[0];
            this.routes['/dow']?.(id);
        } else {
            this.routes['/']?.();
        }
    },

    navigate(path) {
        window.location.hash = path;
    }
};
