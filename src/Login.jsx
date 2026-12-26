
import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    // Demo account
    if (
      email === "demo@ruralcare.test" &&
      password === "RuralCare123"
    ) {
      onLogin("Demo Patient");
      return;
    }

    // Registered accounts
    const users = JSON.parse(
      localStorage.getItem("ruralcareUsers") || "[]"
    );

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      onLogin(user.name);
    } else {
      setMessage("Invalid email or password. Please try again.");
    }
  }

  return (
    <div className="form-container">
      <h1>Patient Login</h1>
      <p>Sign in to access your RuralCare dashboard.</p>

      <form onSubmit={handleLogin}>
        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        <button type="submit">Login</button>
      </form>

      {message && <p>{message}</p>}

      <p><b>Demo email:</b> demo@ruralcare.test</p>
      <p><b>Demo password:</b> RuralCare123</p>
    </div>
  );
}
