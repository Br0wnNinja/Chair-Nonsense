import "./Stats.css";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../../animations/animations";

const stats = [
  {
    value: "98%",
    title: "Posture Accuracy",
  },
  {
    value: "240",
    title: "Pressure Sensors",
  },
  {
    value: "12 ms",
    title: "Adjustment Speed",
  },
  {
    value: "99.8%",
    title: "User Satisfaction",
  },
];

export default function Stats() {
  return (
    <motion.section
      className="stats"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
    >
      <motion.p
        className="section-tag"
        variants={fadeUp}
      >
        PERFORMANCE
      </motion.p>

      <motion.h2 variants={fadeUp}>
        Built for Every Workday.
      </motion.h2>

      <motion.div
        className="stats-grid"
        variants={staggerContainer}
      >
        {stats.map((stat) => (
          <motion.div
            className="stat-card"
            key={stat.title}
            variants={fadeUp}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            transition={{
              duration: 0.25,
            }}
          >
            <motion.h3
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {stat.value}
            </motion.h3>

            <p>{stat.title}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}