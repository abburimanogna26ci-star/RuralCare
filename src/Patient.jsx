
import { useState } from "react";

function Patient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(event) {
    event.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("ruralcareUsers") || "[]"
    );

    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      setMessage("This email is already registered!");
      return;
    }

    const newUser = {
      name,
      email,
      password
    };

    users.push(newUser);

    localStorage.setItem(
      "ruralcareUsers",
      JSON.stringify(users)
    );

    setMessage("Registration successful! You can now login.");

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="form-container">
      <h1>Patient Registration</h1>
      <p>Create your RuralCare account.</p>

      <form onSubmit={handleRegister}>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      {message && <p>{message}</p>}

      <p>Already registered? Go to Login.</p>
    </div>
  );
}

export default Patient;
