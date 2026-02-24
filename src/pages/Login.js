import "./Login.css";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "" || password === "") {
      setError("Please enter username and password");
      return;
    }

    localStorage.setItem("user", username);
    setIsLoggedIn(true);
    navigate("/home");
  };

  return (
  <div className="login-container">
    <div className="login-card">
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="error-text">{error}</p>}

      <button onClick={handleLogin}>Login</button>
    </div>
  </div>
);
}

export default Login;