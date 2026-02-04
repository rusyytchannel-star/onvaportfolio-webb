import "../styles/skills.css";

function Skills() {
  const skills = [
    "Data Entry & Management",
    "Email & Calendar Management",
    "Google workplace",
    "Microsoft Word & Excel",
    "Basic Web & Firebase Support",
    "Basic English Communication",
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

