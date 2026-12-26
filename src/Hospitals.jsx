
import React from "react";

function Hospitals() {
  const hospitals = [
    {
      name: "Government Primary Health Centre",
      location: "Rural Health Centre",
      services: "General checkups, basic medicines",
    },
    {
      name: "Community Health Centre",
      location: "Community Area",
      services: "General treatment and referrals",
    },
    {
      name: "District Government Hospital",
      location: "District Headquarters",
      services: "Specialist consultations and emergency services",
    },
  ];

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Find Government Hospitals</h1>
      <p>Find public healthcare facilities near your community.</p>

      {hospitals.map((hospital, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            padding: "18px",
            margin: "15px 0",
            borderRadius: "10px",
          }}
        >
          <h2>{hospital.name}</h2>
          <p>Location: {hospital.location}</p>
          <p>Services: {hospital.services}</p>
          <button>Request Appointment</button>
        </div>
      ))}
    </div>
  );
}

export default Hospitals;
