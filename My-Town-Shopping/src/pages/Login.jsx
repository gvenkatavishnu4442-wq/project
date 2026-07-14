import { useState } from "react";
import "./login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert("Login Successful!");
    }, 2000);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Customer Login</h2>

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
        />

        <div className="show-password">
          <input
            type="checkbox"
            id="showPassword"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          <label htmlFor="showPassword">Show Password</label>
        </div>

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}

export default Login;