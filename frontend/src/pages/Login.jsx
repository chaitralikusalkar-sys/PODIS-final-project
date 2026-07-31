import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import LoginForm from "../components/auth/LoginForm";
import FullScreenLoader from "../components/common/FullScreenLoader";

import { loginUser } from "../api/authApi";
import { saveToken } from "../utils/auth";

function Login() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (formData) => {

        try {

            setLoading(true);
            setError("");

            console.log("LOGIN DATA:", formData);

            const response = await loginUser(
                formData.username,
                formData.password
            );

            console.log("LOGIN SUCCESS:", response);

            if (!response?.access_token) {
                throw new Error(
                    "Login succeeded but no access token was received."
                );
            }

            saveToken(response.access_token);

            navigate("/dashboard");

        } catch (err) {

            console.error("LOGIN ERROR:", err);

            setError(
                err?.message ||
                "Login failed. Please check your username and password."
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <>
            {loading && <FullScreenLoader />}

            <AuthLayout
                title="Welcome Back"
                subtitle="Sign in to your Private Offline Document Intelligence System"
            >

                {error && (
                    <div className="login-error">
                        {error}
                    </div>
                )}

                <LoginForm
                    onLogin={handleLogin}
                    loading={loading}
                />

            </AuthLayout>
        </>
    );
}

export default Login;