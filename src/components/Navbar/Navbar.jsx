import "./Navbar.css";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Link to="/" className="logo">
        Chair<span>.ai</span>
      </Link>

      <div className="nav-links">
        <motion.a
          href="#"
          whileHover={{ y: -2, color: "#78a7ff" }}
        >
          Home
        </motion.a>

        <motion.a
          href="#features"
          whileHover={{ y: -2, color: "#78a7ff" }}
        >
          Features
        </motion.a>

        <motion.a
          href="#about"
          whileHover={{ y: -2, color: "#78a7ff" }}
        >
          About
        </motion.a>
      </div>

      <motion.button
        className="reserve-btn"
        onClick={() => navigate("/reserve")}
        whileHover={{
          scale: 1.05,
          y: -2,
        }}
        whileTap={{
          scale: 0.95,
        }}
      >
        Reserve
      </motion.button>
    </motion.nav>
  );
}