import "./ContactUs.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div className="contact-page">
      {/* Wave Background */}
      <div className="wave-background"></div>

      <div className="contact-content">
        {/* TITLE */}
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-subtitle">
          We’re here to help <span>•</span> Reach out anytime <span>•</span> CityCare Hospital
        </p>

        {/* CONTACT CARDS */}
        <div className="contact-cards">
          <div className="contact-card">
            <h3>CALL US</h3>
            <p>+91 98765 43210</p>
            <p>24/7 Emergency Support</p>
            <div className="icon-container">
              <FaPhoneAlt size={28} />
            </div>
          </div>

          <div className="contact-card">
            <h3>MAIL US</h3>
            <p>support@citycarehospital.com</p>
            <p>We reply within 24 hours</p>
            <div className="icon-container">
              <FaEnvelope size={28} />
            </div>
          </div>

          <div className="contact-card">
            <h3>REACH US</h3>
            <p>Narasaraopet, Andhra Pradesh</p>
            <p>Open: Mon – Sun</p>
            <div className="icon-container">
              <FaMapMarkerAlt size={28} />
            </div>
          </div>
        </div>

        {/* COMMENT + MAP SECTION */}
        <div className="contact-feedback-section">
          {/* COMMENT FORM */}
          <div className="comment-box">
            <h2>LEAVE A COMMENT</h2>

            <form className="comment-form">
              <div className="form-row">
                <input type="text" placeholder="Name" />
                <input type="text" placeholder="Mobile" />
              </div>

              <input type="email" placeholder="Email" />
              <textarea placeholder="Message"></textarea>

              <button type="submit">Submit</button>
            </form>
          </div>

          {/* MAP */}
          <div className="map-box">
            <iframe
              title="Dr MV Reddy Eye Hospital"
              src="https://www.google.com/maps?q=Dr+MV+Reddy+Eye+Hospital+Narasaraopet&output=embed"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
