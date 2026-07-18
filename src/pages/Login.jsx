import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert(res.data.message);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="auth-shell d-flex align-items-center justify-content-center">
      <div className="auth-card card border-0 shadow-sm p-4 p-md-5">
        <div className="text-center mb-4">
          <span className="section-pill">Welcome back</span>
          <h1 className="h3 fw-bold mt-3 mb-2">Sign in to your account</h1>
          <p className="text-muted mb-0">Swipe into meaningful connections.</p>
        </div>

        <form onSubmit={loginUser}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-brand w-100">
            Login
          </button>
        </form>

        <div className="d-flex justify-content-between mt-4 small">
          <Link to="/register">Create account</Link>
          <Link to="/admin">Admin login</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;