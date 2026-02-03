import {
  FaHeartbeat,
  FaBrain,
  FaBone,
  FaBaby,
  FaStethoscope,
  FaHospitalAlt,
} from "react-icons/fa";

const services = [
  {
    icon: <FaHeartbeat />,
    title: "Cardiology",
    desc: "Comprehensive heart care with advanced diagnostics.",
    color: "#e53935", // red
  },
  {
    icon: <FaBrain />,
    title: "Neurology",
    desc: "Expert care for brain and nervous system disorders.",
    color: "#5e35b1", // purple
  },
  {
    icon: <FaBone />,
    title: "Orthopedics",
    desc: "Advanced treatment for bones and joints.",
    color: "#fb8c00", // orange
  },
  {
    icon: <FaBaby />,
    title: "Pediatrics",
    desc: "Compassionate care for infants and children.",
    color: "#43a047", // green
  },
  {
    icon: <FaStethoscope />,
    title: "General Medicine",
    desc: "Complete primary and preventive healthcare.",
    color: "#1e88e5", // blue
  },
  {
    icon: <FaHospitalAlt />,
    title: "Emergency Care",
    desc: "24/7 emergency services with rapid response.",
    color: "#d81b60", // pink
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <h2>Our Medical Services</h2>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div
              className="service-icon"
              style={{ color: service.color }}
            >
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
