import "../styles/projects.css";

import googleDrive from "../assets/drive.png";
import gmail from "../assets/mail.webp";
import calendar from "../assets/calendar.webp";
import docs from "../assets/doccs.png";
import powerpoint from "../assets/powerpoint.webp";
import zoom from "../assets/zmmm.png";
import capcut from "../assets/capcut.jpg";


import meta from "../assets/meta.png";
import asana from "../assets/asana.webp";
import chatgpt from "../assets/chatgpt.png";

function Projects() {
  return (
    <section id="projects" className="tools-section">
      <h2>Tool I Use</h2>

      {/* CATEGORY 1 */}
      <div className="tools-group">
        <p className="tools-title">
          General Virtual Assistant & Video Editing
        </p>

        <div className="tools-grid">
          <img src={googleDrive} alt="Google Drive" />
          <img src={gmail} alt="Gmail" />
          <img src={calendar} alt="Google Calendar" />
          <img src={docs} alt="Google Docs" />
          <img src={powerpoint} alt="PowerPoint" />
          <img src={zoom} alt="Zoom" />
          <img src={capcut} alt="CapCut" />
        </div>
      </div>

      {/* CATEGORY 2 */}
      <div className="tools-group">
        <p className="tools-title">
          Customer Service & Project Management
        </p>

        <div className="tools-grid">
          <img src={meta} alt="Meta" />
          <img src={asana} alt="Asawna" />
          <img src={chatgpt} alt="ChatGPT" />
        </div>
      </div>
    </section>
  );
}

export default Projects;
