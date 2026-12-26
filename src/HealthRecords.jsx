
import { useState } from "react";

function HealthRecords() {
  const [records, setRecords] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [condition, setCondition] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const newRecord = {
      patientName,
      bloodGroup,
      condition,
      notes
    };

    setRecords([...records, newRecord]);

    setPatientName("");
    setBloodGroup("");
    setCondition("");
    setNotes("");
  }

  return (
    <div className="form-container">
      <h1>Digital Health Records</h1>
      <p>Enter and view your basic health information.</p>

      <form onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <input
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          required
          placeholder="Enter patient name"
        />

        <label>Blood Group</label>
        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          required
        >
          <option value="">Select blood group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>O+</option>
          <option>O-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>Unknown</option>
        </select>

        <label>Medical Condition</label>
        <input
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="Enter condition (if any)"
        />

        <label>Additional Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter additional information"
        />

        <button type="submit">Save Health Record</button>
      </form>

      <h2>Saved Records</h2>

      {records.length === 0 && <p>No records added yet.</p>}

      {records.map((record, index) => (
        <div className="service-card" key={index}>
          <h3>{record.patientName}</h3>
          <p>Blood Group: {record.bloodGroup}</p>
          <p>Condition: {record.condition || "Not provided"}</p>
          <p>Notes: {record.notes || "None"}</p>
        </div>
      ))}
    </div>
  );
}

export default HealthRecords;
