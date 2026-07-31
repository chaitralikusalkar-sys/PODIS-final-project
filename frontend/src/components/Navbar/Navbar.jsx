import { Link, useNavigate } from "react-router-dom";
import { FaShieldAlt, FaUserCircle } from "react-icons/fa";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("access_token");
        navigate("/");
    };

    return (
        <header className="top-navbar">

            {/* Brand */}
            <Link to="/dashboard" className="navbar-brand">

                <FaShieldAlt className="navbar-logo" />

                <div>
                    <h2>PODIS</h2>
                    <span>Private Offline Document Intelligence</span>
                </div>

            </Link>

            {/* Right side */}
            <div className="navbar-right">

                <div className="navbar-user">
                    <FaUserCircle />
                    <span>User</span>
                </div>

                <button
                    className="navbar-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </header>
    );
}

export default Navbar;