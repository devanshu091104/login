import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5001/api/auth/register",
        form
      );

      alert(response.data.message);

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration failed"
      );
    }
  };

  return (
    <div className="page">

      <nav className="navbar">
        <div className="logo">🍴 Food's Restaurant</div>

        <div className="nav-links">
          <span>sign</span>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <div className="login-container">
        <form
          className="login-box"
          onSubmit={handleRegister}
        >
          <h1>Register</h1>

          <label>Full Name</label>

          <input
            name="name"
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>

          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Register
          </button>

          <p>
            Already registered?{" "}
            <Link to="/login">Login</Link>
          </p>
        </form>
      </div>

    </div>
  );
}

export default Register;