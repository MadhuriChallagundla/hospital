import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import PatientAccess from "./pages/PatientAccess";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookAppointment from "./components/Bookappointment/BookAppointment";
import Dashboard from "./pages/Dashboard";
import ContactUs from "./pages/ContactUs";

/* 🔒 PROTECTED ROUTE */
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("loggedInPatient");
  return isLoggedIn ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/patient-access" element={<PatientAccess />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact-us" element={<ContactUs />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book-appointment"
          element={
            <ProtectedRoute>
              <BookAppointment />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
