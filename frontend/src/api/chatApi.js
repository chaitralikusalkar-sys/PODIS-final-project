
import axios from "axios";
import { getToken } from "../utils/auth";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000",
    timeout: 60000,
});

export const chatWithAI = async (
    question,
    documentId = null,
    searchAll = true
) => {
    try {

        const token = getToken();

        const response = await API.post(
            "/chat/ask",
            {
                question: question,
                search_all: searchAll,
                document_id: documentId,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    ...(token
                        ? {
                            Authorization: `Bearer ${token}`,
                        }
                        : {}),
                },
            }
        );

        return response.data;

    } catch (error) {

        console.error("Chat API Error:", error);

        if (error.response) {

            console.error(
                "Backend Error:",
                error.response.data
            );

            console.error(
                "Status:",
                error.response.status
            );

        } else {

            console.error(
                "Network Error:",
                error.message
            );

        }

        throw error;
    }
};
