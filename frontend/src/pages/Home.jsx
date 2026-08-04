import Hero from "../components/Home/Hero";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="features-section">

        <h2>
          Key Features
        </h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>📁 Document Management</h3>

            <p>
              Upload, organize, and manage all your important
              documents in one secure location.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤖 AI Chat</h3>

            <p>
              Ask questions and receive intelligent answers
              directly from your uploaded documents using PODIS AI.
            </p>
          </div>

          <div className="feature-card">
            <h3>🔒 Secure Offline Storage</h3>

            <p>
              Keep your files safe with completely offline
              storage and controlled access.
            </p>
          </div>

          <div className="feature-card">
            <h3>🔍 Smart Search</h3>

            <p>
              Quickly find information using semantic document
              search and AI-powered retrieval.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;