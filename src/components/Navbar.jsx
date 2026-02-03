import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <NavLink to="/" className="logo-link">
          <img src={logo} alt="CityCare Logo" className="navbar-logo-img" />
          <span>CityCare Hospital</span>
        </NavLink>
      </div>

      <ul className="navbar-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><a href="/#services">Services</a></li>
        <li><a href="/#doctors">Doctors</a></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li>
          <NavLink to="/contact-us" className={({ isActive }) => isActive ? "active" : ""}>
            Contact Us
          </NavLink>
        </li>
        <li>
          <NavLink to="/patient-access" className="appointment-btn">
            Book Appointment
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;


