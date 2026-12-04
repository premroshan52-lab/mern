import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5001/api/users",
    withCredentials: true
});

export const registerUser = async (data) => {
    const res = await api.post("/register", data);
    return res.data;
};

export const loginUser = async (data) => {
    const res = await api.post("/login", data);
    return res.data;
};

export const getProfile = async () => {
    const res = await api.get("/profile");
    return res.data;
};

export const logoutUser = async () => {
    const res = await api.post("/logout");
    return res.data;
};