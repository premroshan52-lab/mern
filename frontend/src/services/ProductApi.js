import api from "./api";

export const getProducts = async () => {
    const res = await api.get("/api/products");
    return res.data;
};

export const addProduct = async (product) => {
    const res = await api.post("/api/products", product);
    return res.data;
};

export const updateProduct = async (id, product) => {
    const res = await api.put(`/api/products/${id}`, product);
    return res.data;
};

export const deleteProduct = async (id) => {
    const res = await api.delete(`/api/products/${id}`);
    return res.data;
};