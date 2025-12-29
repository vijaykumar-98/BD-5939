import { useState } from "react";
import React from 'react';
import { useNavigate } from "react-router-dom";
import "./Login.css";


const Login = () => {
//   const [form, setForm] = useState({ email: "", password: "" });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [data,setData] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  const body1 = { email, password };
  const apiUrl = "http://localhost:3001/api/signup/login";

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
    console.log("Login successful", result);

    localStorage.setItem("jwtToken", result.token);
    navigate("/crud");
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  return (
  <div className="login-container">
    <div className="login-card">
      <h2>Login</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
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
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  </div>
);
};

export default Login;
