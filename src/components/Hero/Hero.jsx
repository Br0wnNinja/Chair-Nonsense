import "./Hero.css";
import chair from "../../assets/images/chair.jpg";

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  fadeUp,
  staggerContainer,
} from "../../animations/animations";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <motion.section
      className="hero"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div
        className="hero-left"
        variants={staggerContainer}
      >
        <motion.p
          className="hero-tag"
          variants={fadeUp}
        >
          INTRODUCING CHAIR ONE
        </motion.p>

        <motion.h1 variants={fadeUp}>
          The Chair
          <br />
          That Learns
          <br />
          You.
        </motion.h1>

        <motion.p
          className="hero-description"
          variants={fadeUp}
        >
          Experience the world's first AI-powered ergonomic
          office chair that adapts in real time to improve
          posture, comfort, and productivity.
        </motion.p>

        <motion.div
          className="hero-buttons"
          variants={fadeUp}
        >
          <motion.button
            className="primary"
            onClick={() => navigate("/reserve")}
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{
              scale: 0.96,
            }}
          >
            Reserve Now
          </motion.button>

          <motion.button
            className="secondary"
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{
              scale: 0.96,
            }}
          >
            Watch Demo
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-right"
        variants={fadeUp}
      >
        <motion.div
          className="chair-card"
          whileHover={{
            y: -8,
            rotate: -2,
          }}
          transition={{
            duration: 0.3,
          }}
        >
          <img
            src={chair}
            alt="Chair.ai ergonomic chair"
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}