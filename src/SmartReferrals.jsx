
import { useState } from "react";

export default function SmartReferrals() {
  const [need, setNeed] = useState("");
  const [result, setResult] = useState("");

  function findReferral(e) {
    e.preventDefault();

    const referrals = {
      fever: "A Primary Health Centre (PHC) may be a suitable first point of contact.",
      emergency: "Seek emergency medical care immediately. Contact local emergency services.",
      specialist: "A Community Health Centre or District Hospital may help arrange specialist care.",
      checkup: "A nearby Primary Health Centre may be suitable for a routine check-up."
    };

    setResult(referrals[need]);
  }

  return (
    <div className="form-container">
      <h1>Smart Referrals</h1>
      <p>Select your healthcare need to see a suggested starting point.</p>

      <form onSubmit={findReferral}>
        <label>Select your need</label>

        <select
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          required
        >
          <option value="">Choose an option</option>
          <option value="fever">General health concern</option>
          <option value="checkup">Routine check-up</option>
          <option value="specialist">Specialist consultation</option>
          <option value="emergency">Emergency</option>
        </select>

        <button type="submit">Find Healthcare Option</button>
      </form>

      {result && (
        <div>
          <h3>Suggested next step</h3>
          <p>{result}</p>
        </div>
      )}

      <p>
        This is a basic demo, not a medical diagnosis.
        For emergencies, seek immediate professional help.
      </p>
    </div>
  );
}
