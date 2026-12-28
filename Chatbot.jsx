import React, { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([
    {
      text: "Hello! Welcome to RuralCare. How can I help you?",
      sender: "bot"
    }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const question = input.toLowerCase();
    let reply = "Sorry, I don't have that information. Please contact a healthcare professional.";

    if (question.includes("hospital")) {
      reply = "Please visit the Hospitals section to find hospital information.";
    } else if (question.includes("doctor")) {
      reply = "Please visit the Doctors section to find doctor details.";
    } else if (question.includes("appointment")) {
      reply = "You can book an appointment through our Doctors section.";
    } else if (question.includes("hello") || question.includes("hi")) {
      reply = "Hello! How can I help you today?";
    } else if (question.includes("health")) {
      reply = "I can help with general health awareness. What would you like to know?";
    }

    setMessages(prev => [
      ...prev,
      { text: input, sender: "user" },
      { text: reply, sender: "bot" }
    ]);

    setInput("");
  };

  return (
    <div style={{
      width: "320px",
      padding: "15px",
      border: "1px solid #ccc",
      borderRadius: "12px",
      background: "white"
    }}>
      <h3>RuralCare Chatbot</h3>

      <div style={{ height: "250px", overflowY: "auto" }}>
        {messages.map((msg, index) => (
          <p key={index} style={{
            textAlign: msg.sender === "user" ? "right" : "left"
          }}>
            <b>{msg.sender === "bot" ? "Bot: " : "You: "}</b>
            {msg.text}
          </p>
        ))}
      </div>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Ask something..."
      />

      <button onClick={sendMessage}>Send</button>

      <small>
        For medical concerns, consult a qualified healthcare professional.
        This chatbot does not provide diagnosis or treatment.
      </small>
    </div>
  );
}

export default Chatbot;
