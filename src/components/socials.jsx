import "../styles/socials.css";

import gmail from "../assets/mail.webp";
import facebook from "../assets/facebook.webp";
import linkedin from "../assets/linked.webp";

function Socials() {
  return (
    <section id="hire" className="socials-section">
      <div className="socials-container">

        <span className="socials-eyebrow">Let’s Work Together</span>

        <h2>Hire Me</h2>

        <p className="socials-description">
          I’m open to long-term or project-based opportunities.
          Feel free to reach out through any of the platforms below —
          I respond professionally and promptly.
        </p>

        <div className="socials-grid">
          
          <a className="social-card" >
              <img src={gmail} alt="Email" />
              <h3>russelrkdesk@gmail.com</h3>
              <p>Best for detailed inquiries</p>
              <span className="hint">Response within 24 hours</span>
            </a>

          <a
            href="https://www.facebook.com/rasiruedas"
            target="_blank"
            rel="noreferrer"
            className="social-card"
          >
            <img src={facebook} alt="Facebook" />
            <h4>Facebook</h4>
            <p>Quick messages & follow-ups</p>
            <span className="hint">Fast response</span>
          </a>


          <a
            href="https://www.linkedin.com/in/russel-ken-ruedas-73b772363/"
            target="_blank"
            rel="noreferrer"
            className="social-card"
          >
            <img src={linkedin} alt="LinkedIn" />
            <span>LinkedIn</span>
            <p>For further discussion!</p>
            <span className="hint">Fast response</span>
          </a>

        </div>
      </div>
    </section>
  );
}

export default Socials;
