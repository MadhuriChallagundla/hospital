import { useState } from "react";
import "./BookAppointment.css";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    doctor: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment booked successfully!");
  };

  return (
    <div className="appointment-page">
      <div className="appointment-wrapper">

        {/* LEFT SIDE – FORM */}
        <div className="appointment-left">
          <h2>Book an Appointment</h2>
          <p>Please fill in the details below</p>

          <form className="appointment-form" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} />
            <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone Number" required onChange={handleChange} />

            <select name="department" required onChange={handleChange}>
              <option value="">Select Department</option>
              <option>General Medicine</option>
              <option>Cardiology</option>
              <option>Orthopedics</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
            </select>

            <input type="text" name="doctor" placeholder="Preferred Doctor (optional)" onChange={handleChange} />
            <input type="date" name="date" required onChange={handleChange} />

            <textarea
              name="message"
              placeholder="Describe your problem (optional)"
              rows="4"
              onChange={handleChange}
            />

            <button type="submit">Confirm Appointment</button>
          </form>
        </div>

        {/* RIGHT SIDE – IMAGE */}
        <div className="appointment-right">
          <img
            src="https://images.unsplash.com/photo-1580281657527-47f249e8fdbd"
            alt="Doctor Appointment"
          />
        </div>

      </div>
    </div>
  );
};

export default Appointment;
