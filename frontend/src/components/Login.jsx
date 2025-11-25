import React, { useState } from "react";
import "../style1.css"

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // For now, simple hardcoded check
    if (email && password) {
      onLogin(); // call parent function to allow access
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <>
     
    <div className="login-container">
      <h2 Style="color:Black">Login To NASA APOD Explorer</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />  <br></br><br></br>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
             <br></br> <br></br>
      <button onClick={handleLogin}>Login</button>
    </div>
    </>
  );
}
