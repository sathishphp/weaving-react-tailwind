// src/api/api.ts
// ===========================
// src/api/api.ts
// ===========================
import axios from "axios";
import toast from "react-hot-toast";

let showLoaderHandler: (() => void) | null = null;
let hideLoaderHandler: (() => void) | null = null;

export const injectLoader = (
    showLoader: () => void,
    hideLoader: () => void
) => {
    showLoaderHandler = showLoader;
    hideLoaderHandler = hideLoader;
};

const API = axios.create({
    baseURL: "http://localhost:3000/api/v1",
});

// ===========================
// REQUEST INTERCEPTOR
// ===========================
API.interceptors.request.use(
    (config) => {
        showLoaderHandler?.();

        const token = localStorage.getItem("accessToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        hideLoaderHandler?.();
        return Promise.reject(error);
    }
);

// ===========================
// RESPONSE INTERCEPTOR
// ===========================
API.interceptors.response.use(
    (response) => {
        hideLoaderHandler?.();
        return response;
    },
    (error) => {
        hideLoaderHandler?.();

        const message =
            error?.response?.data?.message || "Something went wrong";

        toast.error(message);

        // Optional logout for 401
        if (error?.response?.status === 401) {
            localStorage.removeItem("accessToken");
            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default API;
/*import axios from "axios";
import toast from "react-hot-toast";

const API = axios.create({
    baseURL: "http://localhost:3000/api/v1",
});

// ✅ REQUEST INTERCEPTOR (Attach Bearer Token)
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// ✅ RESPONSE INTERCEPTOR (Global Error Handling)
API.interceptors.response.use(
    response => response,
    async error => {
        const message =
            error.response?.data?.message || "Something went wrong";

        toast.error(message);
        const originalRequest = error.config;

        // If token expired
        if (error.response && error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem('refreshToken');
                const res = await API.post('/refresh', { token: refreshToken });
                localStorage.setItem('accessToken', res.data.accessToken);

                // Retry original request with new token
                originalRequest.headers['Authorization'] = `Bearer ${res.data.accessToken}`;
                return API(originalRequest);
            } catch (err) {
                // Refresh failed → force logout
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);
*/

/*API.interceptors.response.use(
    (res) => res,
    (error) => {
        const message =
            error.response?.data?.message || "Something went wrong";

        toast.error(message);

        if (error.response?.status === 401) {
            localStorage.clear();
            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);
*/