
import { useState } from "react";

function Doctors() {
  const [message, setMessage] = useState("");

  const doctors = [
    {
      name: "Dr. Ananya",
      specialty: "General Physician",
      experience: "5 years"
    },
    {
      name: "Dr. Rahul",
      specialty: "Child Specialist",
      experience: "7 years"
    },
    {
      name: "Dr. Priya",
      specialty: "Women's Health",
      experience: "6 years"
    }
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Doctor Consultation</h1>
      <p>Explore our sample doctor profiles.</p>

      {doctors.map((doctor, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            margin: "15px 0",
            borderRadius: "10px"
          }}
        >
          <h2>{doctor.name}</h2>
          <p>Specialty: {doctor.specialty}</p>
          <p>Experience: {doctor.experience}</p>

          <button
            onClick={() =>
              setMessage("Demo consultation request selected for " + doctor.name)
            }
          >
            Request Consultation
          </button>
        </div>
      ))}

      {message && <h3>{message}</h3>}
    </div>
  );
}

export default Doctors;
