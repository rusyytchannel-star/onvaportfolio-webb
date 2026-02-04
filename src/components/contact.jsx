import "../styles/contact.css";
import contactImg from "../assets/fierce.jpg"; // replace with your image

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* LEFT CONTENT */}
        <div className="contact-content">
          <span className="contact-highlight">Why should I be hired?</span>

          <h2>Because I don’t just work — I deliver results.</h2>

          <p>
            I’m a reliable, detail-oriented virtual assistant with a strong
            background in communication, data handling, and digital tools.
            I take ownership of tasks, adapt quickly, and make sure every job
            is done with precision and professionalism.
          </p>

          <p>
            i may be in Virtual World, but once i've learned. I adapt it quickly. I do things smoothly and quickly. This time, with confidence.
          </p>

          <a href="#hire" className="contact-btn">
            Contact Me
          </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="contact-image">
          <img src={contactImg} alt="Contact Visual" />
        </div>

      </div>
    </section>
  );
}

export default Contact;
