const BASE_URL = "http://127.0.0.1:8000";

// ==========================
// Register User
// ==========================
export async function registerUser(userData) {

  const response = await fetch(`${BASE_URL}/auth/register`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(userData),

  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Registration failed");
  }

  return data;
}

// ==========================
// Login User
// ==========================
export async function loginUser(email, password) {

  const formData = new URLSearchParams();

  // FastAPI OAuth2PasswordRequestForm expects:
  formData.append("username", email);
  formData.append("password", password);

  const response = await fetch(`${BASE_URL}/auth/login`, {

    method: "POST",

    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },

    body: formData,

  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Login failed");
  }

  return data;
}