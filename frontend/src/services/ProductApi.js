import api from "./api";

export const getProducts = async () => {
    return (await api.get("/products")).data;
};

export const createProduct = async (data) => {
    return (await api.post("/products", data)).data;
};

export const updateProduct = async (id, data) => {
    return (await api.put(`/products/${id}`, data)).data;
};

export const deleteProduct = async (id) => {
    return (await api.delete(`/products/${id}`)).data;
};