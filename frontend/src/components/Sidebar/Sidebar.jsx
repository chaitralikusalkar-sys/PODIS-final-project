import { Link } from "react-router-dom";

import {
  FaHome,
  FaFileAlt,
  FaUpload,
  FaCog
} from "react-icons/fa";

function Sidebar() {
  return (

    <aside className="hidden md:block fixed top-16 left-0 w-64 h-screen bg-gray-900 text-white">

      <div className="p-6">

        <h2 className="text-xl font-bold mb-8">
          Dashboard
        </h2>

        <nav className="space-y-5">

          <Link
            to="/dashboard"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaHome />
            Dashboard
          </Link>

          <Link
            to="/documents"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaFileAlt />
            Documents
          </Link>

          <Link
            to="/upload"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaUpload />
            Upload
          </Link>

          <Link
            to="/settings"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaCog />
            Settings
          </Link>

        </nav>

      </div>

    </aside>

  );
}

export default Sidebar;
