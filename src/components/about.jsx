import FadeInSection from "./FadeInSection";
import myImage1 from "../assets/pres.jpg";
import myImage2 from "../assets/speaking.jpg";
import myImage4 from "../assets/handsup.jpg";
import myImage5 from "../assets/classy.jpg";
import myImage6 from "../assets/pictureko.jpg";
import myImage7 from "../assets/picturekoulit.jpg";
import myImage8 from "../assets/picturena.jpg";
import myImage9 from "../assets/smile.jpg";
import "../styles/about.css";

function About() {
  return (
    <FadeInSection>
      <section id="about" className="about-section">
        <div className="about-wrapper">

          <div className="about-text">
            <h2>About me</h2>
            <p>
              Hello! I'm Russel Ken Ruedas, a dedicated 21-year-old professional
              based in the Philippines with a growing expertise in computer
              technology. I have hands-on experience managing customer inquiries
              for a family business through our Facebook page, where I developed
              strong communication skills that are well-suited for roles in
              customer service and data entry. In addition to my technical
              background, I've served as a secretary in my organization, working
              closely with executives. My responsibilities included organizing
              paperwork, scheduling meetings, and sending proposals via email.
              Over time, I advanced to an executive role myself, gaining valuable
              leadership and organizational experience. I'm a versatile
              freelancer with a diverse skill set, committed to helping clients
              achieve their goals. Whether you need someone detail-oriented for
              data management or a dependable communicator for customer
              interactions, I’m here to support you. I'm also open to learning
              new skills and am eager to be trained to meet any unique project
              requirements. Dedicated, passionate, and consistent—I look forward
              to being a valuable partner in your projects!
            </p>
          </div>

          <div className="about-images">
            <img src={myImage1} alt="Russel Ken Ruedas" />
            <img src={myImage2} alt="Speaking" />
            <img src={myImage4} alt="Casual1" />
            <img src={myImage5} alt="Casual2" />
            <img src={myImage6} alt="Casual3" />
            <img src={myImage7} alt="Casual4" />
            <img src={myImage8} alt="Casual5" />
            <img src={myImage9} alt="Casual6" />
            
          </div>

        </div>
      </section>
    </FadeInSection>
  );
}

export default About;
