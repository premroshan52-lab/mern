import api from "./api";

export const registerUser = async (data) => {
    return (await api.post("/users/register", data)).data;
};

export const loginUser = async (data) => {
    return (await api.post("/users/login", data)).data;
};

export const logoutUser = async () => {
    return (await api.post("/users/logout")).data;
};

export const getProfile = async () => {
    return (await api.get("/users/profile")).data;
};

export const getAllUsers = async () => {
    return (await api.get("/users")).data;
};

export const deleteUser = async (id) => {
    return (await api.delete(`/users/${id}`)).data;
};