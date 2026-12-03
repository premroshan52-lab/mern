import api from "./api";

export const getTasks = async () => {
    const response = await api.get("/tasks");
    return response.data;
};

export const addTask = async (data) => {
    const response = await api.post("/tasks", data);
    return response.data;
};

export const updateTask = async (id, data) => {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
};

export const deleteTask = async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
};