const API_URL = "http://localhost:8000";

export async function loginUser(username, password) {

    const formData = new URLSearchParams();

    formData.append("username", username);
    formData.append("password", password);

    const response = await fetch(
        `${API_URL}/auth/login`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },

            body: formData.toString(),
        }
    );

    const data = await response.json();

    console.log("LOGIN STATUS:", response.status);
    console.log("LOGIN RESPONSE:", data);

    if (!response.ok) {

        if (typeof data.detail === "string") {
            throw new Error(data.detail);
        }

        throw new Error("Login failed.");
    }

    return data;
}