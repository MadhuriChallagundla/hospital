import { useEffect } from "react";
import {
  FaUserMd,
  FaHospital,
  FaSmile,
  FaAward,
  FaHeartbeat,
  FaLightbulb,
  FaHandshake,
} from "react-icons/fa";
import "./About.css";

const stats = [
  { icon: <FaHospital />, value: "15+", label: "Years of Excellence" },
  { icon: <FaUserMd />, value: "60+", label: "Expert Doctors" },
  { icon: <FaSmile />, value: "25,000+", label: "Happy Patients" },
  { icon: <FaAward />, value: "12+", label: "Medical Awards" },
];

const mvv = [
  {
    icon: <FaHeartbeat />,
    title: "Our Mission",
    text: "To deliver compassionate, affordable, and high-quality healthcare focused on patient well-being.",
  },
  {
    icon: <FaLightbulb />,
    title: "Our Vision",
    text: "To become a trusted healthcare leader through innovation, excellence, and ethical medical practices.",
  },
  {
    icon: <FaHandshake />,
    title: "Our Values",
    text: "Integrity, empathy, teamwork, accountability, and commitment to continuous improvement.",
  },
];

const journey = [
  { year: "2010", text: "CityCare Hospital founded with 20 beds." },
  { year: "2015", text: "Advanced surgical & diagnostic units launched." },
  { year: "2020", text: "Expanded into a multi-specialty hospital." },
  { year: "2024", text: "Recognized as a leading healthcare provider." },
];

const About = () => {
  useEffect(() => {
    const items = document.querySelectorAll(".timeline-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.3 }
    );

    items.forEach((item) => observer.observe(item));
  }, []);

  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <h1>About CityCare Hospital</h1>
      </section>

      {/* INTRO */}
      <section className="about-intro">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            CityCare Hospital is a multi-specialty healthcare center committed to
            delivering world-class medical services with compassion and care.
          </p>
          <p>
            With advanced facilities and experienced professionals, we ensure
            trusted and patient-focused treatment.
          </p>
        </div>

        <div className="about-image">
          <img src="/images/hospital.jpg" alt="Hospital" />
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon">{item.icon}</div>
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="about-mvv">
        {mvv.map((item, index) => (
          <div className="mvv-card" key={index}>
            <div className="mvv-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </section>

      {/* JOURNEY */}
      <section className="about-timeline">
        <h2>Our Journey</h2>
        <div className="timeline">
          {journey.map((item, index) => (
            <div
              key={index}
              className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            >
              <span className="timeline-year">{item.year}</span>
              <p>{item.text}</p>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Your Health Is Our Priority</h2>
        <p>Experience trusted care with modern medical expertise.</p>
        <a href="/book-appointment" className="cta-btn">
          Book Appointment
        </a>
      </section>
    </div>
  );
};

export default About;
