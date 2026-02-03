import { Link } from "react-router-dom";
import "./Auth.css";

const Register = () => {
  return (
    <div className="auth-container">
      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="auth-card">
          <h2>Patient Registration</h2>
          <p>Create your CityCare Hospital account</p>

          <form className="auth-form">
            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              required
            />

            <input
              type="password"
              placeholder="Create Password"
              required
            />

            <button type="submit">Register</button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <img src="/images/doctor.png" alt="Doctor" />
      </div>

    </div>

  );
};

export default Register;
