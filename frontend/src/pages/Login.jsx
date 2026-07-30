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


            const response = await loginUser(
                formData.email,
                formData.password
            );


            saveToken(
                response.access_token
            );


            alert("Login Successful");


            navigate("/dashboard");


        } catch (err) {

            setError(
                err.message
            );


        } finally {

            setLoading(false);

        }

    };


    return (

        <>

            {
                loading && <FullScreenLoader />
            }


            <AuthLayout>

                <div className="login-container">

                    <h2>
                        PODIS Login
                    </h2>


                    {
                        error && (

                            <p
                                style={{
                                    color: "red"
                                }}
                            >
                                {error}
                            </p>

                        )
                    }


                    <LoginForm

                        onLogin={handleLogin}

                        loading={loading}

                    />


                </div>

            </AuthLayout>

        </>

    );

}


export default Login;