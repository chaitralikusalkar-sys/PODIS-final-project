import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="pt-20 min-h-screen bg-gray-100">

        {/* Hero Section */}

        <section className="flex flex-col justify-center items-center text-center px-6 py-20">

          <h1 className="text-4xl md:text-6xl font-bold text-blue-600">
            Welcome to PODIS
          </h1>

          <p className="text-gray-600 text-lg md:text-xl mt-6 max-w-2xl">
            PODIS (Personal Offline Document Information System) helps you
            securely manage, organize, upload, and search your documents in one
            place.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">

            <Link
              to="/login"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition duration-300"
            >
              Register
            </Link>

          </div>

        </section>

        {/* Features Section */}

        <section className="max-w-7xl mx-auto px-6 py-12">

          <h2 className="text-3xl font-bold text-center mb-10">
            Key Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">
                📁 Document Management
              </h3>

              <p className="text-gray-600">
                Upload, organize, and manage all your important documents in one
                secure location.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">
                🔒 Secure Storage
              </h3>

              <p className="text-gray-600">
                Keep your files safe with secure offline storage and controlled
                access.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">
                🔍 Fast Search
              </h3>

              <p className="text-gray-600">
                Quickly find documents using powerful search functionality.
              </p>
            </div>

          </div>

        </section>

      </div>
    </>
  );
}

export default Home;