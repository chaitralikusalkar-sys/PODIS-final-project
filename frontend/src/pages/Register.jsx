import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import RegisterForm from "../components/auth/RegisterForm";

import { registerUser } from "../api/authApi";

function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    async function handleRegister(formData) {

        if (

            formData.password !==

            formData.confirmPassword

        ) {

            setError(

                "Passwords do not match."

            );

            return;

        }

        try {

            setLoading(true);

            setError("");

            await registerUser({

                name: formData.name,

                email: formData.email,

                password: formData.password

            });

            alert(

                "Registration Successful"

            );

            navigate("/login");

        }

        catch (err) {

            setError(

                err.message

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <AuthLayout>

            <h2>

                Register

            </h2>

            {

                error && (

                    <p style={{ color: "red" }}>

                        {error}

                    </p>

                )

            }

            <RegisterForm

                onRegister={handleRegister}

                loading={loading}

            />

        </AuthLayout>

    );

}

export default Register;