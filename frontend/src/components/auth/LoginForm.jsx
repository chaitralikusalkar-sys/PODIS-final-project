import { useState } from "react";
import "../../css/LoginForm.css";

function LoginForm({ onLogin, loading }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        onLogin({
            username: username.trim(),
            password,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="login-form">

            <div className="form-group">

                <label htmlFor="username">
                    Username
                </label>

                <input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

            </div>

            <div className="form-group">

                <label htmlFor="password">
                    Password
                </label>

                <input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

            </div>

            <button
                type="submit"
                className="login-button"
                disabled={loading}
            >
                {loading ? "Logging in..." : "Login"}
            </button>

        </form>
    );
}

export default LoginForm;