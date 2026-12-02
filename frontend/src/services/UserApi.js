import api from "./api";

export const getAllUsers = async () => {
    const res = await api.get("/api/users");
    return res.data;
};

export const createUser = async (user) => {
    const res = await api.post("/api/users", user);
    return res.data;
};

export const updateUserById = async (id, user) => {
    const res = await api.put(`/api/users/${id}`, user);
    return res.data;
};

export const deleteUserById = async (id) => {
    const res = await api.delete(`/api/users/${id}`);
    return res.data;
};