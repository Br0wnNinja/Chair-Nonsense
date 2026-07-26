import "./AISection.css";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
} from "../../animations/animations";

export default function AISection() {
  return (
    <motion.section
      id="about"
      className="ai-section"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
    >
      <motion.div
        className="ai-left"
        variants={staggerContainer}
      >
        <motion.p
          className="section-tag"
          variants={fadeUp}
        >
          ARTIFICIAL INTELLIGENCE
        </motion.p>

        <motion.h2 variants={fadeUp}>
          Your Chair
          <br />
          Learns With You.
        </motion.h2>

        <motion.p variants={fadeUp}>
          Chair.ai continuously analyzes posture,
          pressure distribution, sitting habits,
          and movement throughout the day.

          Instead of forcing you into one
          "correct" position, it intelligently
          adapts to how you naturally work,
          reducing fatigue before discomfort
          begins.
        </motion.p>
      </motion.div>

      <motion.div
        className="ai-right"
        variants={fadeUp}
      >
        <motion.div
          className="brain-card"
          whileHover={{
            scale: 1.04,
            rotate: 1
          }}
        >
          <motion.div
            className="circle"
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity
            }}
          />

          <div className="line line1"></div>
          <div className="line line2"></div>
          <div className="line line3"></div>

          <motion.div
            className="node n1"
            animate={{ opacity: [0.3,1,0.3] }}
            transition={{ duration:2, repeat:Infinity }}
          />

          <motion.div
            className="node n2"
            animate={{ opacity: [1,0.3,1] }}
            transition={{ duration:2.2, repeat:Infinity }}
          />

          <motion.div
            className="node n3"
            animate={{ opacity: [0.3,1,0.3] }}
            transition={{ duration:2.5, repeat:Infinity }}
          />

          <motion.div
            className="node n4"
            animate={{ opacity: [1,0.3,1] }}
            transition={{ duration:2.7, repeat:Infinity }}
          />

          <motion.div
            className="node n5"
            animate={{ opacity: [0.3,1,0.3] }}
            transition={{ duration:2.3, repeat:Infinity }}
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}