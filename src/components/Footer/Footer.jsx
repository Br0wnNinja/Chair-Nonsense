import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Chair.ai</h2>
          <p>
            The future of ergonomic intelligence,
            powered by artificial intelligence.
          </p>
        </div>

        <div className="footer-links">

          <div>
            <h3>Company</h3>
            <a href="#">About</a>
            <a href="#">Technology</a>
            <a href="#">Careers</a>
          </div>

          <div>
            <h3>Resources</h3>
            <a href="#">Blog</a>
            <a href="#">FAQ</a>
            <a href="#">Support</a>
          </div>

          <div>
            <h3>Contact</h3>
            <a href="mailto:hello@chair.ai">hello@chair.ai</a>
            <a href="#">San Francisco, CA</a>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Chair.ai. All rights reserved.
      </div>
    </footer>
  );
}