import axios from "axios";

const allowedDomain = "http://localhost:8080";

const api = axios.create({
    baseURL: allowedDomain,
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL);

    if (url.origin !== allowedDomain) {
        throw new Error("Domain not allowed");
    }

    return config;
});

export default api;