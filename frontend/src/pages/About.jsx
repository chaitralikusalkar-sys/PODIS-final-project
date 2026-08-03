import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Header */}

      <section className="about-hero">

        <h1>About PODIS AI</h1>

        <p>
          PODIS (Private Offline Document Intelligence System) is an
          AI-powered document assistant designed to analyze, search,
          and understand PDF documents completely offline while
          maintaining user privacy.
        </p>

      </section>

      {/* Mission */}

      <section className="about-card">

        <h2>🎯 Our Mission</h2>

        <p>
          Our goal is to provide students, researchers and professionals
          with a secure offline AI assistant that can summarize documents,
          answer questions, generate notes and retrieve information
          without uploading files to the cloud.
        </p>

      </section>

      {/* Features */}

      <section className="feature-grid">

        <div className="feature-card">
          <h3>📄 PDF Upload</h3>
          <p>
            Upload PDF documents securely for intelligent processing.
          </p>
        </div>

        <div className="feature-card">
          <h3>🤖 AI Chat</h3>
          <p>
            Ask questions naturally and receive contextual answers.
          </p>
        </div>

        <div className="feature-card">
          <h3>🔍 Semantic Search</h3>
          <p>
            Find relevant information instantly using AI embeddings.
          </p>
        </div>

        <div className="feature-card">
          <h3>🔒 Offline Privacy</h3>
          <p>
            Your documents never leave your computer.
          </p>
        </div>

      </section>

      {/* Technologies */}

      <section className="about-card">

        <h2>⚙️ Technologies Used</h2>

        <div className="tech-list">

          <span>React</span>

          <span>FastAPI</span>

          <span>Python</span>

          <span>FAISS</span>

          <span>OCR</span>

          <span>LongChain</span>

          <span>LLM</span>

        </div>

      </section>

    </div>
  );
}

export default About;