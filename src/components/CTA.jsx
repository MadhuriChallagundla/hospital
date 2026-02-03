import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="cta">
      <h2>Your Health Matters to Us</h2>
      <p>Consult experienced doctors across all departments.</p>
      <Link to="/book-appointment" className="cta-btn">
        Schedule an Appointment
      </Link>
    </section>
  );
};

export default CTA;
