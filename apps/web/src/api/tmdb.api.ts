import axios from 'axios';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

/**
 * TMDB Axios Instance
 * Cấu hình tập trung cho các yêu cầu đến TMDB API
 */
export const tmdbClient = axios.create({
    baseURL: TMDB_BASE_URL,
    params: {
        api_key: TMDB_API_KEY,
    },
});

// Thêm interceptor để xử lý lỗi hoặc log nếu cần
tmdbClient.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('TMDB API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);
