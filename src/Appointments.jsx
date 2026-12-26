
import { useState } from "react";

function Appointments() {
  const [name, setName] = useState("");
  const [hospital, setHospital] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const appointments = JSON.parse(
      localStorage.getItem("ruralcareAppointments") || "[]"
    );

    const newAppointment = {
      id: Date.now(),
      name,
      hospital,
      date,
      reason,
      status: "Pending"
    };

    appointments.push(newAppointment);

    localStorage.setItem(
      "ruralcareAppointments",
      JSON.stringify(appointments)
    );

    setMessage("Appointment request submitted successfully!");

    setName("");
    setHospital("");
    setDate("");
    setReason("");
  }

  return (
    <div className="form-container">
      <h1>Book an Appointment</h1>
      <p>Request an appointment at a government healthcare facility.</p>

      <form onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          required
        />

        <label>Select Hospital</label>
        <select
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
          required
        >
          <option value="">Choose a hospital</option>
          <option value="Primary Health Centre">Primary Health Centre</option>
          <option value="Community Health Centre">Community Health Centre</option>
          <option value="District Government Hospital">District Government Hospital</option>
        </select>

        <label>Appointment Date</label>
        <input
          type="date"
          value={date}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Reason for Visit</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Enter reason for appointment"
          required
        />

        <button type="submit">Submit Request</button>
      </form>

      {message && <h3>{message}</h3>}
    </div>
  );
}

export default Appointments;
