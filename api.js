// TMDB API Functions
const BASE_URL = 'https://api.themoviedb.org/3';

const API = {
    async getUpcomingMovies() {
        try {
            const res = await fetch(`${BASE_URL}/movie/upcoming?api_key=${CONFIG.tmdb_api_key}`);
            if (!res.ok) throw new Error('Failed to fetch upcoming movies');
            return await res.json();
        } catch (error) {
            console.error(error);
            return { results: [] };
        }
    },

    async getMovie(id) {
        try {
            const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${CONFIG.tmdb_api_key}`);
            if (!res.ok) return null;
            return await res.json();
        } catch (error) {
            console.error(error);
            return null;
        }
    },

    async getMovieTranslations(id) {
        try {
            const res = await fetch(`${BASE_URL}/movie/${id}/translations?api_key=${CONFIG.tmdb_api_key}`);
            if (!res.ok) return { translations: [] };
            return await res.json();
        } catch (error) {
            console.error(error);
            return { translations: [] };
        }
    },

    async getSimilarMovies(id) {
        try {
            const res = await fetch(`${BASE_URL}/movie/${id}/similar?api_key=${CONFIG.tmdb_api_key}`);
            if (!res.ok) return { results: [] };
            return await res.json();
        } catch (error) {
            console.error(error);
            return { results: [] };
        }
    },

    async getMovieVideos(id) {
        try {
            const res = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${CONFIG.tmdb_api_key}`);
            if (!res.ok) return { results: [] };
            return await res.json();
        } catch (error) {
            console.error(error);
            return { results: [] };
        }
    },

    async searchMovies(query) {
        try {
            const res = await fetch(`${BASE_URL}/search/movie?api_key=${CONFIG.tmdb_api_key}&query=${encodeURIComponent(query)}`);
            if (!res.ok) return { results: [] };
            return await res.json();
        } catch (error) {
            console.error(error);
            return { results: [] };
        }
    }
};
