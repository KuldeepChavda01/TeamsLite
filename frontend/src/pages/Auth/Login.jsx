import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import api from "../../utils/api";
import "./Form.css";

const Login = ({ showAlert }) => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!credentials.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!credentials.password.trim()) {
      newErrors.password = "Password is required";
    } else if (credentials.password.length < 6) {
      newErrors.password = "Password must be atleast six characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setTimeout(() => {
        setErrors({});
      }, 3000);
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValidate = validate();

    if (isValidate) {
      try {
        const response = await api.post("/auth/login", credentials);
        if (response.data.success) {
          showAlert(response.data.message, "success");
          login(response.data.user, response.data.token);
          setTimeout(() => {
            navigate("/");
          }, 1000);
        }
      } catch (err) {
        const msg = err.response?.data?.message || "Login failed";
        showAlert(msg, "error");
      }
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2>TeamsLite Login</h2>
        <p>Enter your credentials to access your dashboard</p>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="user@teamslite.com"
            value={credentials.email}
            onChange={(e) =>
              setCredentials({ ...credentials, email: e.target.value })
            }
          />
          {errors.email && <small className="error-msg">{errors.email}</small>}
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={credentials.password}
            onChange={(e) =>
              setCredentials({ ...credentials, password: e.target.value })
            }
          />
          {errors.password && (
            <small className="error-msg">{errors.password}</small>
          )}
        </div>

        <button type="submit" className="auth-btn">
          Login
        </button>
        <span className="auth-switch">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </span>
      </form>
    </div>
  );
};

export default Login;
