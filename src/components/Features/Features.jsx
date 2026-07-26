import "./Features.css";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../../animations/animations";

const features = [
  {
    number: "01",
    title: "Adaptive Intelligence",
    text: "Chair.ai learns your posture over time and automatically adjusts support before discomfort begins."
  },
  {
    number: "02",
    title: "Pressure Mapping",
    text: "Hundreds of embedded sensors monitor pressure distribution and optimize seating in real time."
  },
  {
    number: "03",
    title: "Silent Motion",
    text: "Precision motors adjust lumbar support, recline angle, and seat tension almost silently."
  }
];

export default function Features() {
  return (
    <motion.section
    id="features"
      className="features"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
    >
      <motion.p className="section-tag" variants={fadeUp}>
        WHY CHAIR.AI
      </motion.p>

      <motion.h2 variants={fadeUp}>
        Technology That Disappears.
      </motion.h2>

      <motion.div className="cards" variants={staggerContainer}>
        {features.map((feature) => (
          <motion.div
            className="card"
            key={feature.number}
            variants={fadeUp}
            whileHover={{
              y: -8,
              scale: 1.03,
              transition: { duration: 0.2 }
            }}
          >
            <span className="number">
              {feature.number}
            </span>

            <h3>
              {feature.title}
            </h3>

            <p>
              {feature.text}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More →
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}