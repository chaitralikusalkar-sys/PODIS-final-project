const API_URL = "http://localhost:8000";

/* =========================
   LOGIN
========================= */

export async function loginUser(username, password) {

    const body = new URLSearchParams();

    body.append("username", username);
    body.append("password", password);

    const response = await fetch(
        `${API_URL}/auth/login`,
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/x-www-form-urlencoded",
            },

            body: body.toString(),
        }
    );

    const data = await response.json();

    console.log("LOGIN RESPONSE:", data);

    if (!response.ok) {

        if (typeof data.detail === "string") {
            throw new Error(data.detail);
        }

        throw new Error("Login failed.");
    }

    return data;
}


/* =========================
   REGISTER
========================= */

export async function registerUser(userData) {

    const response = await fetch(
        `${API_URL}/auth/register`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify(userData),
        }
    );

    const data = await response.json();

    console.log("REGISTER RESPONSE:", data);

    if (!response.ok) {

        if (typeof data.detail === "string") {
            throw new Error(data.detail);
        }

        throw new Error("Registration failed.");
    }

    return data;
}


/* =========================
   FORGOT PASSWORD
========================= */

export async function forgotPassword(email) {

    const response = await fetch(
        `${API_URL}/auth/forgot-password`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                email,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {

        if (typeof data.detail === "string") {
            throw new Error(data.detail);
        }

        throw new Error(
            "Failed to send reset link."
        );
    }

    return data;
}


/* =========================
   RESET PASSWORD
========================= */

export async function resetPassword(
    token,
    password
) {

    const response = await fetch(
        `${API_URL}/auth/reset-password`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                token,
                password,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {

        if (typeof data.detail === "string") {
            throw new Error(data.detail);
        }

        throw new Error(
            "Password reset failed."
        );
    }

    return data;
}