import "../styles/services.css";

function Services() {
  const services = [
    {
      title: "Administrative Support",
      desc: "Daily administrative tasks to help your business run smoothly."
    },
    {
      title: "Data Management",
      desc: "Accurate data entry, organization, and maintenance."
    },
    {
      title: "Short videos editing",
      desc: "For Facebook, TikToks, Youtube reels video"
    },
  ];

  return (
    <section id="services" className="services-section">
      <h2 className="section-title">Services</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
