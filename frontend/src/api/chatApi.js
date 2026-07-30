import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000",
    timeout: 60000,
});

export const chatWithAI = async (question) => {
    try {
        const response = await API.post("/ai/chat", {
            question,
        });

        return response.data;
    } catch (error) {
        console.error("Chat API Error:", error);

        if (error.response) {
            console.log(error.response.data);
        }

        throw error;
    }
};