
import { useState, useEffect } from "react";

function Dashboard({ patientName, onNavigate }) {
  const [appointments, setAppointments] = useState([]);
  const [activeSection, setActiveSection] = useState("dashboard");

  useEffect(() => {
    const savedAppointments = JSON.parse(
      localStorage.getItem("ruralcareAppointments") || "[]"
    );

    setAppointments(
      savedAppointments.filter(
        (appointment) =>
          appointment.name.toLowerCase() === patientName.toLowerCase()
      )
    );
  }, [patientName]);

  function navigate(page) {
    setActiveSection(page);
    onNavigate(page);
  }

  return (
    <div className="patient-dashboard">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          💚 RuralCare
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <button
          className="sidebar-link active"
          onClick={() => setActiveSection("dashboard")}
        >
          🏠 <span>Dashboard</span>
        </button>

        <button
          className="sidebar-link"
          onClick={() => navigate("appointments")}
        >
          📅 <span>Appointments</span>
        </button>

        <button
          className="sidebar-link"
          onClick={() => navigate("doctors")}
        >
          👨‍⚕️ <span>Find Doctors</span>
        </button>

        <button
          className="sidebar-link"
          onClick={() => navigate("hospitals")}
        >
          🏥 <span>Hospitals</span>
        </button>

        <button
          className="sidebar-link"
          onClick={() => navigate("records")}
        >
          📋 <span>Health Records</span>
        </button>

        <button
          className="sidebar-link"
          onClick={() => navigate("referrals")}
        >
          🔄 <span>Smart Referrals</span>
        </button>

        <div className="sidebar-bottom">
          <p>RuralCare Patient Portal</p>
          <small>Your health matters 💚</small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        <div className="dashboard-topbar">
          <div>
            <p className="dashboard-subtitle">PATIENT PORTAL</p>
            <h2>My Dashboard</h2>
          </div>

          <div className="profile-badge">
            <button onClick={() => navigate("profile")}>
                👤 My Profile
            </button>

            <div className="profile-avatar">
                {patientName.charAt(0).toUpperCase()}
            </div>

            <div>
                <strong>{patientName}</strong>
                <small>Patient</small>
            </div>
           </div>
        </div>

        {/* Welcome Section */}
        <section className="welcome-banner">
          <div>
            <p>WELCOME TO RURALCARE</p>
            <h1>Hello, {patientName}! 👋</h1>
            <p>
              Manage your healthcare services and appointments
              from one convenient place.
            </p>

            <button onClick={() => navigate("appointments")}>
              Book an Appointment →
            </button>
          </div>

          <div className="welcome-icon">🏥</div>
        </section>

        {/* Statistics */}
        <section className="dashboard-stats">

          <div className="dashboard-card">
            <div className="stat-icon">📅</div>
            <p>Total Appointments</p>
            <h2>{appointments.length}</h2>
          </div>

          <div className="dashboard-card">
            <div className="stat-icon">⏳</div>
            <p>Pending Requests</p>
            <h2>
              {appointments.filter(
                (a) => a.status === "Pending"
              ).length}
            </h2>
          </div>

          <div className="dashboard-card">
            <div className="stat-icon">🏥</div>
            <p>Healthcare Services</p>
            <h2>5</h2>
          </div>

        </section>

        {/* Quick Services */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Quick Access</h2>
              <p>Explore your healthcare services.</p>
            </div>
          </div>

          <div className="dashboard-services">

            <button onClick={() => navigate("doctors")}>
              <span>👨‍⚕️</span>
              <strong>Find Doctors</strong>
              <small>Consultation services</small>
            </button>

            <button onClick={() => navigate("hospitals")}>
              <span>🏥</span>
              <strong>Find Hospitals</strong>
              <small>Healthcare facilities</small>
            </button>

            <button onClick={() => navigate("appointments")}>
              <span>📅</span>
              <strong>Appointments</strong>
              <small>Book your visit</small>
            </button>

            <button onClick={() => navigate("records")}>
              <span>📋</span>
              <strong>Health Records</strong>
              <small>View your records</small>
            </button>

            <button onClick={() => navigate("referrals")}>
              <span>🔄</span>
              <strong>Smart Referrals</strong>
              <small>Referral services</small>
            </button>

          </div>
        </section>

        {/* Appointment History */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Recent Appointments</h2>
              <p>Your appointment request history.</p>
            </div>

            <button
              className="view-all-button"
              onClick={() => navigate("appointments")}
            >
              View All →
            </button>
          </div>

          {appointments.length === 0 ? (
            <div className="empty-appointments">
              <span>📅</span>
              <h3>No appointments yet</h3>
              <p>
                Your appointment requests will appear here.
              </p>

              <button onClick={() => navigate("appointments")}>
                Book Appointment
              </button>
            </div>
          ) : (
            <div className="appointment-list">
              {appointments.slice().reverse().map((appointment) => (
                <div
                  className="appointment-item"
                  key={appointment.id}
                >
                  <div>
                    <h3>{appointment.hospital}</h3>
                    <p>📅 {appointment.date}</p>
                    <p>Reason: {appointment.reason}</p>
                  </div>

                  <span className="appointment-status">
                    {appointment.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="dashboard-footer">
          © 2026 RuralCare | Healthcare for Everyone 💚
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
