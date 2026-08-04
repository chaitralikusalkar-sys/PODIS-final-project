import { motion } from "framer-motion";
import { FaArrowRight, FaCloudUploadAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import AIOrb from "./AIOrb";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-bg">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="blob blob3"></div>
      </div>

      <motion.div
        className="hero-left"
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <span className="badge">
          🚀 AI Powered Offline Assistant
        </span>

        <h1>
          Chat With Your
          <span> Documents</span>
        </h1>

        <p>
          Upload PDFs, search instantly, extract knowledge,
          and interact with your documents using AI —
          completely offline.
        </p>

        <div className="hero-buttons">
          <Link to="/upload" className="primary-btn">
            <FaCloudUploadAlt />
            Upload PDF
          </Link>

          <Link to="/chat" className="secondary-btn">
            Start Chat
            <FaArrowRight />
          </Link>
        </div>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <AIOrb />
      </motion.div>

    </section>
  );
}

export default Hero;