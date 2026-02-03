import { useNavigate } from "react-router-dom";
import "./PatientAccess.css";

const PatientAccess = () => {
  const navigate = useNavigate();

  return (
    <div className="access-page">
      <div className="access-header">
        <h1>Book an Appointment</h1>
        <p>Please select how you want to continue</p>
      </div>

      <div className="access-cards">
        {/* NEW PATIENT */}
        <div className="access-card" onClick={() => navigate("/register")}>
          <h2>New Patient</h2>
          <p>Create an account and book your appointment easily.</p>
          <button>Register</button>
        </div>

        {/* EXISTING PATIENT */}
        <div className="access-card" onClick={() => navigate("/login")}>
          <h2>Existing Patient</h2>
          <p>Login to manage and book your appointments.</p>
          <button>Login</button>
        </div>
      </div>
    </div>
  );
};

export default PatientAccess;
