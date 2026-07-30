import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Register User
export const registerUser = (userData) => {
  return API.post("/register", userData);
};

// Login User
export const loginUser = (userData) => {
  return API.post("/login", userData);
};