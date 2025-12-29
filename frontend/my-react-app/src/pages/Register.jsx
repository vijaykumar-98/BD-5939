import { useState } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";


const Register = () => {
  const [name, setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [data,setData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  

    
  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  const body1 = { email, password };
  const apiUrl = "http://localhost:3001/api/signup/register";

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // ✅ fixed typo
      },
      body: JSON.stringify(body1),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json(); // ✅ use response
    setData(result); // optional
    console.log("registration successful", result);
    navigate("/");
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  return (
  <div className="register-container">
    <div className="register-card">
      <h2>Register</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  </div>
);
}

export default Register;
