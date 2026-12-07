import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5001/api",
    withCredentials: true,
    timeout: 10000
});

api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL);

    if (url.origin !== "http://localhost:5001") {
        throw new Error("Domain not allowed");
    }

    return config;
});

export default api;