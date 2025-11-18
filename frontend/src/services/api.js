import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Backend API URL

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// This interceptor runs before each request is sent.
// It retrieves the JWT token from localStorage and adds it to the
// 'x-auth-token' header if it exists. This automates the process of
// sending the token for authenticating with protected backend routes.
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['x-auth-token'] = token;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
};

export const getEmployees = async () => {
    const response = await api.get('/employees');
    return response.data;
};

export default api;
