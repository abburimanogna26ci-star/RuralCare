
import { useState } from "react";
import Chatbot from "../Chatbot";
import Hospitals from "./Hospitals";
import Patient from "./Patient";
import Doctors from "./Doctors";
import Appointments from "./Appointments";
import HealthRecords from "./HealthRecords";
import Login from "./Login";
import SmartReferrals from "./SmartReferrals";
import Dashboard from "./Dashboard";
import PatientProfile from "./PatientProfile";

import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [loggedInUser, setLoggedInUser] = useState("");

  function handleLogin(name) {
    setLoggedInUser(name);
    setCurrentPage("dashboard");
  }

  function handleLogout() {
    setLoggedInUser("");
    setCurrentPage("home");
  }

  if (currentPage === "login") {
    return (
      <div className="app">
        <button onClick={() => setCurrentPage("home")}>
          ← Back to Home
        </button>
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  if (currentPage !== "home") {
    return (
      <div className="app">

        <div style={{ padding: "15px" }}>
          <button
            onClick={() =>
              setCurrentPage(
                loggedInUser ? "dashboard" : "home"
              )
            }
          >
            ← Back
          </button>

          {loggedInUser && (
            <button onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>

        {currentPage === "dashboard" && (
          <Dashboard
            patientName={loggedInUser}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === "profile" && loggedInUser && (
          <PatientProfile patientName={loggedInUser} />
        )}

        {currentPage === "patient" && <Patient />}
        {currentPage === "doctors" && <Doctors />}
        {currentPage === "hospitals" && <Hospitals />}
        {currentPage === "appointments" && <Appointments />}
        {currentPage === "records" && <HealthRecords />}
        {currentPage === "referrals" && <SmartReferrals />}

      </div>
    );
  }

  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">💚 RuralCare</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        {loggedInUser ? (
          <>
            <button onClick={() => setCurrentPage("dashboard")}>
              Dashboard
            </button>
            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setCurrentPage("login")}>
              Login
            </button>

            <button onClick={() => setCurrentPage("patient")}>
              Register
            </button>
          </>
        )}
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">HEALTHCARE FOR EVERYONE</p>

          <h1>
            Quality Healthcare,
            <span> Closer to You.</span>
          </h1>

          <p className="hero-text">
            Access healthcare services, find nearby hospitals,
            connect with doctors and manage your health records
            – all in one place.
          </p>

          <button
            className="primary-button"
            onClick={() =>
              setCurrentPage(
                loggedInUser ? "dashboard" : "patient"
              )
            }
          >
            Get Started →
          </button>
        </div>

        <div className="hero-image">
          <div className="health-icon">🏥</div>
          <h2>Your Health Matters</h2>
          <p>Care without boundaries.</p>
        </div>
      </section>

      <section className="services" id="services">
        <p className="section-tag">WHAT WE PROVIDE</p>

        <h2>Our Healthcare Services</h2>

        <p className="section-description">
          Making essential healthcare services accessible to everyone.
        </p>

        <div className="service-grid">

          <div className="service-card" onClick={() => setCurrentPage("doctors")}>
            <div className="service-icon">👨‍⚕️</div>
            <h3>Doctor Consultation</h3>
            <p>Connect with healthcare professionals.</p>
          </div>

          <div className="service-card" onClick={() => setCurrentPage("hospitals")}>
            <div className="service-icon">🏥</div>
            <h3>Find Hospitals</h3>
            <p>Discover government hospitals.</p>
          </div>

          <div className="service-card" onClick={() => setCurrentPage("appointments")}>
            <div className="service-icon">📅</div>
            <h3>Appointments</h3>
            <p>Request healthcare appointments.</p>
          </div>

          <div className="service-card" onClick={() => setCurrentPage("records")}>
            <div className="service-icon">📋</div>
            <h3>Health Records</h3>
            <p>Manage your health information.</p>
          </div>

          <div className="service-card" onClick={() => setCurrentPage("referrals")}>
            <div className="service-icon">🔄</div>
            <h3>Smart Referrals</h3>
            <p>Support continuity of care.</p>
          </div>

          <div className="service-card" onClick={() => alert("Language support coming soon!")}>
            <div className="service-icon">🌐</div>
            <h3>Local Languages</h3>
            <p>Access Telugu and Kannada information.</p>
          </div>

        </div>
      </section>

      <section className="about" id="about">
        <h2>Healthcare Without Distance</h2>

        <p>
          RuralCare aims to bridge the healthcare gap between
          urban and rural communities through accessible digital
          healthcare services.
        </p>
      </section>

      <footer id="contact">
        <h2>RuralCare 💚</h2>
        <p>Bringing healthcare closer to every community.</p>

        <p className="disclaimer">
          RuralCare is a demonstration project, not a replacement
          for professional medical advice or emergency care.
        </p>

        <p>© 2026 RuralCare. All rights reserved.</p>
      </footer>

      <Chatbot />
    </div>
  );
}

export default App;
