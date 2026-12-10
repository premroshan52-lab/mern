import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL
    || "http://localhost:5001/api";

const allowedDomains = [
    "https://campus-marketplace-backend-3olg.onrender.com"
];

if (import.meta.env.DEV) {
    allowedDomains.push("http://localhost:5001");
}

const api = axios.create({

    baseURL,

    withCredentials: true,

    timeout: 30000
});

// Domain whitelisting
api.interceptors.request.use((config) => {

    const url = new URL(
        config.url || "",
        config.baseURL
    );

    if (!allowedDomains.includes(url.origin)) {

        throw new Error("Request to unallowed domain");
    }

    if (import.meta.env.PROD && url.protocol !== "https:") {

        throw new Error("HTTPS connection required");
    }

    return config;
});

export default api;