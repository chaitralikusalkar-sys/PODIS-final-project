import { useState } from "react";
import AuthLayout from "../layouts/AuthLayout";
import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";
import { forgotPassword } from "../api/authApi";

function ForgotPassword() {

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    async function handleForgot(email) {

        try {

            setLoading(true);

            setError("");

            const data = await forgotPassword(email);

            setMessage(data.message);

        }

        catch (err) {

            setError(err.message);

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <AuthLayout>

            <h2>

                Forgot Password

            </h2>

            {

                message &&

                <p>{message}</p>

            }

            {

                error &&

                <p style={{ color: "red" }}>

                    {error}

                </p>

            }

            <ForgotPasswordForm

                onSubmit={handleForgot}

                loading={loading}

            />

        </AuthLayout>

    );

}

export default ForgotPassword;