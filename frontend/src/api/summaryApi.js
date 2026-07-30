import axios from "axios";

const API = axios.create({

    baseURL: "http://127.0.0.1:8000"

});

export const generateSummary = async (text) => {

    const response = await API.post("/ai/summary", {

        text

    });

    return response.data;

};