import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5001/api/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login successful");

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login failed"
      );
    }
  };

  return (
    <div className="page">

      <nav className="navbar">
        <div className="logo">
          🍴 Food's Restaurant
        </div>

        <div className="nav-links">
          <span>Sign</span>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <div className="login-container">
        <form
          className="login-box"
          onSubmit={handleLogin}
        >
          <h1>Login</h1>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Login
          </button>

          <p>
            If not registered, please{" "}
            <Link to="/register">
              Register!
            </Link>
          </p>
        </form>
      </div>

    </div>
  );
}

export default Login;