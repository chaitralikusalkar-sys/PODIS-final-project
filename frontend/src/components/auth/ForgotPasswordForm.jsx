import { useState } from "react";

function ForgotPasswordForm({ onSubmit, loading }) {

    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit(email);

    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <button
                type="submit"
                disabled={loading}
            >

                {

                    loading

                        ? "Sending..."

                        : "Send Reset Link"

                }

            </button>

        </form>

    );

}

export default ForgotPasswordForm;