import { NavLink } from "react-router-dom";

import {
    FaHome,
    FaFileAlt,
    FaUpload,
    FaHistory,
    FaCog
} from "react-icons/fa";

import "../../styles/Dashboard.css";

function Sidebar() {

    const getLinkClass = ({ isActive }) =>
        `sidebar-link ${isActive ? "active" : ""}`;

    return (

        <aside className="dashboard-sidebar">

            {/* Brand */}
            <div className="sidebar-brand">

                <div className="sidebar-brand-icon">
                    🛡️
                </div>

                <div>
                    <h2>PODIS</h2>
                    <span>Offline AI</span>
                </div>

            </div>


            {/* Navigation */}
            <nav className="sidebar-nav">

                <NavLink
                    to="/dashboard"
                    className={getLinkClass}
                >
                    <FaHome />
                    <span>Dashboard</span>
                </NavLink>


                <NavLink
                    to="/documents"
                    className={getLinkClass}
                >
                    <FaFileAlt />
                    <span>Documents</span>
                </NavLink>


                <NavLink
                    to="/upload"
                    className={getLinkClass}
                >
                    <FaUpload />
                    <span>Upload</span>
                </NavLink>


                <NavLink
                    to="/history"
                    className={getLinkClass}
                >
                    <FaHistory />
                    <span>History</span>
                </NavLink>


                <NavLink
                    to="/settings"
                    className={getLinkClass}
                >
                    <FaCog />
                    <span>Settings</span>
                </NavLink>

            </nav>

        </aside>
    );
}

export default Sidebar;