import api from "./api";

export const summarizeTask = async (description) => {
    const response = await api.post("/ai/summarize", {
        description
    });

    return response.data;
};