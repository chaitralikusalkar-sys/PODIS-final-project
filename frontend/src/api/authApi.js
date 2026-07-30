const API_URL = "http://localhost:8000";

export async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Login Failed");
    }

    return data;
}


export async function registerUser(userData) {

    const response = await fetch(

        `${API_URL}/auth/register`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(userData)

        }

    );

    const data = await response.json();

    if (!response.ok) {

        throw new Error(

            data.detail ||

            "Registration Failed"

        );

    }

    return data;

}


export async function forgotPassword(email) {

    const response = await fetch(

        `${API_URL}/auth/forgot-password`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                email

            })

        }

    );

    const data = await response.json();

    if (!response.ok) {

        throw new Error(

            data.detail ||

            "Failed to send reset link."

        );

    }

    return data;

}

export async function resetPassword(token, password) {

    const response = await fetch(

        `${API_URL}/auth/reset-password`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                token,

                password

            })

        }

    );

    const data = await response.json();

    if (!response.ok) {

        throw new Error(

            data.detail ||

            "Password reset failed."

        );

    }

    return data;

}