import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Comprehensive Healthcare for Every Need</h1>
        <p>
          Trusted doctors, modern technology, and compassionate care —
          all under one roof.
        </p>
        <Link to="/book-appointment" className="hero-btn">
          Book Appointment
        </Link>
      </div>
    </section>
  );
};

export default Hero;
