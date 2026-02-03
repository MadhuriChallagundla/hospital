import "./Profile.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [patient, setPatient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("loggedInPatient"));

    if (!data) {
      navigate("/login");
    } else {
      setPatient(data);
    }
  }, [navigate]);

  if (!patient) return null;

  return (
    <div className="profile-page">
      <h1>Patient Profile</h1>

      <div className="profile-card">
        <div className="profile-left">
          <img
            src="/images/patient.png"
            alt="Patient"
            className="profile-avatar"
          />
          <h2>{patient.name}</h2>
          <p className="profile-role">Registered Patient</p>
        </div>

        <div className="profile-right">
          <h3>Personal Information</h3>

          <div className="profile-info">
            <span>Email:</span>
            <p>{patient.email}</p>
          </div>

          <div className="profile-info">
            <span>Phone:</span>
            <p>{patient.phone}</p>
          </div>

          <div className="profile-info">
            <span>Age:</span>
            <p>{patient.age}</p>
          </div>

          <div className="profile-info">
            <span>Gender:</span>
            <p>{patient.gender}</p>
          </div>

          <button
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
