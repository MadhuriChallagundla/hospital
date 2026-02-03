import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [patient, setPatient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInPatient = JSON.parse(
      localStorage.getItem("loggedInPatient")
    );

    if (!loggedInPatient) {
      navigate("/login");
    } else {
      setPatient(loggedInPatient);
    }
  }, [navigate]);

  if (!patient) return null;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "50px 30px",
        background: "#f5f7fa",
      }}
    >
      <h1 style={{ color: "#2c3e50" }}>Patient Dashboard</h1>
      <p style={{ marginTop: "8px", color: "#555" }}>
        Welcome back, <strong>{patient.name}</strong>
      </p>

      {/* INFO CARD */}
      <div
        style={{
          marginTop: "30px",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          maxWidth: "520px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <h3 style={{ marginBottom: "20px", color: "#007bff" }}>
          Patient Information
        </h3>

        <p><b>Name:</b> {patient.name}</p>
        <p><b>Email:</b> {patient.email}</p>
        <p><b>Phone:</b> {patient.phone}</p>
        <p><b>Age:</b> {patient.age}</p>
        <p><b>Gender:</b> {patient.gender}</p>
      </div>

      {/* ACTION BUTTONS */}
      <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
        <button
          onClick={() => navigate("/profile")}
          style={btnStyle}
        >
          View Profile
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("loggedInPatient");
            navigate("/login");
          }}
          style={{ ...btnStyle, background: "#ff5722" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

const btnStyle = {
  padding: "10px 22px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Dashboard;
