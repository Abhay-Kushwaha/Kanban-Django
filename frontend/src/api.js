import axios from "axios";

const BASE_URL = "http://localhost:8000/api/";
const REFRESH_URL = `${BASE_URL}token/refresh/`;

const API = axios.create({ baseURL: BASE_URL });

// Flag to prevent multiple refresh calls
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// Request interceptor
API.interceptors.request.use(
    (req) => {
        const token = localStorage.getItem("access");
        if (token) req.headers.Authorization = `Bearer ${token}`;
        return req;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
API.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            error.response.data?.code === "token_not_valid" &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem("refresh");
                if (!refreshToken) throw new Error("No refresh token");

                const { data } = await axios.post(REFRESH_URL, { refresh: refreshToken });
                localStorage.setItem("access", data.access);
                API.defaults.headers.common["Authorization"] = `Bearer ${data.access}`;
                originalRequest.headers.Authorization = `Bearer ${data.access}`;
                return API(originalRequest);
            } catch (refreshError) {
                localStorage.removeItem("access");
                localStorage.removeItem("refresh");
                window.location.reload(); // Force a clean reload
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export default API;
