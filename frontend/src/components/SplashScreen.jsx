import { motion } from "framer-motion";
import "./SplashScreen.css";

function SplashScreen() {
  return (
    <motion.div
      className="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Animated Ring */}
      <motion.div
        className="ring"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "linear",
        }}
      />

      {/* Center Logo */}
      <motion.div
        className="logo-circle"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 0.6,
          type: "spring",
          stiffness:120
        }}
      >
        P
      </motion.div>

      {/* PODIS */}
      <motion.h1
        className="logo-text"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.5,
          duration: 0.7,
        }}
      >
        PODIS
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="tagline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.5,
          duration: 1,
        }}
      >
        Private Offline Document Intelligence System
      </motion.p>

      {/* Floating Particles */}
      <div className="particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </motion.div>
  );
}

export default SplashScreen;