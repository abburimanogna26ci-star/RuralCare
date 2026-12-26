
import { useState, useEffect } from "react";

function PatientProfile({ patientName }) {
  const storageKey = `ruralcareProfile_${patientName}`;

  const [profile, setProfile] = useState({
    name: patientName,
    age: "",
    phone: "",
    village: "",
    email: ""
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existingProfile = JSON.parse(
      localStorage.getItem(storageKey) || "null"
    );

    if (existingProfile) {
      setProfile(existingProfile);
    }
  }, [storageKey]);

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
    setSaved(false);
  }

  function handleSave(e) {
    e.preventDefault();

    localStorage.setItem(
      storageKey,
      JSON.stringify(profile)
    );

    setSaved(true);
  }

  return (
    <div className="dashboard-section">
      <div className="section-heading">
        <div>
          <h2>My Profile</h2>
          <p>Manage your personal information.</p>
        </div>
        <span>👤</span>
      </div>

      <form onSubmit={handleSave} className="profile-form">

        <div className="profile-avatar">
          {profile.name.charAt(0).toUpperCase()}
        </div>

        <label>Full Name</label>
        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
          required
        />

        <label>Age</label>
        <input
          name="age"
          type="number"
          min="1"
          max="120"
          value={profile.age}
          onChange={handleChange}
          placeholder="Enter your age"
        />

        <label>Phone Number</label>
        <input
          name="phone"
          type="tel"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={profile.email}
          onChange={handleChange}
          placeholder="Enter email"
        />

        <label>Village / Address</label>
        <input
          name="village"
          value={profile.village}
          onChange={handleChange}
          placeholder="Enter your village"
        />

        <button type="submit">
          Save Profile
        </button>

        {saved && (
          <p style={{ color: "green" }}>
            Profile updated successfully! ✓
          </p>
        )}

      </form>
    </div>
  );
}

export default PatientProfile;
