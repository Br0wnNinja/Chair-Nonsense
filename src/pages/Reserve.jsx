import "./Reserve.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import chair from "../assets/images/chair.jpg";

export default function Reserve() {
  return (
    <section className="reserve-page">
      {/* Background Glow */}
      <div className="reserve-glow"></div>

      {/* Back Button */}
      <motion.div
        className="back-home"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/">← Back to Home</Link>
      </motion.div>

      <div className="reserve-container">
        {/* LEFT SIDE */}
        <motion.div
          className="reserve-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-tag">EARLY ACCESS</p>

          <h1>
            Reserve
            <br />
            Chair One
          </h1>

          <p className="reserve-description">
            Join the first wave of people experiencing AI-powered
            ergonomic seating. Reserve today to receive priority
            production, lifetime software updates, and exclusive
            launch pricing.
          </p>

          <div className="reserve-benefits">
            <div>✓ Priority Production</div>
            <div>✓ Lifetime AI Updates</div>
            <div>✓ Ships Early 2027</div>
            <div>✓ 2-Year Warranty</div>
          </div>

          <motion.img
            src={chair}
            alt="Chair.ai"
            className="reserve-chair"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="reserve-card"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>Reserve Your Chair</h2>

          <p>
            Fill out the form below and we'll contact you as
            production begins.
          </p>

          <form>
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="John Smith"
              />
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="john@email.com"
              />
            </div>

            <div className="input-group">
              <label>Company</label>
              <input
                type="text"
                placeholder="Optional"
              />
            </div>

            <div className="input-group">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                defaultValue="1"
              />
            </div>

            <motion.button
              whileHover={{
                scale: 1.03,
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="submit-btn"
            >
              Reserve My Chair
            </motion.button>
          </form>

          <div className="reserve-note">
            No payment required today.
            <br />
            We'll notify you before launch.
          </div>
        </motion.div>
      </div>
    </section>
  );
}