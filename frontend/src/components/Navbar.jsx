import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("access_token");

        navigate("/");

    };

    return (

        <nav className="navbar">

            <div className="logo">

                <div className="logo-icon">
                    🛡️
                </div>

                <div className="logo-text">

                    <h2>PODIS</h2>

                    <span>
                        Offline AI
                    </span>

                </div>

            </div>

            <ul className="nav-links">

                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "nav-active" : ""
                        }
                    >
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/documents"
                        className={({ isActive }) =>
                            isActive ? "nav-active" : ""
                        }
                    >
                        My Documents
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/upload"
                        className={({ isActive }) =>
                            isActive ? "nav-active" : ""
                        }
                    >
                        Upload
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            isActive ? "nav-active" : ""
                        }
                    >
                        Dashboard
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/chat"
                        className={({ isActive }) =>
                            isActive ? "nav-active" : ""
                        }
                    >
                        AI Chat
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/history"
                        className={({ isActive }) =>
                            isActive ? "nav-active" : ""
                        }
                    >
                        History
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/settings"
                        className={({ isActive }) =>
                            isActive ? "nav-active" : ""
                        }
                    >
                        Settings
                    </NavLink>
                </li>

            </ul>

            <div className="profile">

                <span className="user">
                    👤 User
                </span>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;