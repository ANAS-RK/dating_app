import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginAdmin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        email,
        password,
      });

      localStorage.setItem("adminToken", res.data.token);
      alert(res.data.message);
      navigate("/admin/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Admin Login Failed");
    }
  };

  return (
    <div className="auth-shell d-flex align-items-center justify-content-center">
      <div className="auth-card card border-0 shadow-sm p-4 p-md-5">
        <div className="text-center mb-4">
          <span className="section-pill">Admin access</span>
          <h1 className="h3 fw-bold mt-3 mb-2">Admin login</h1>
          <p className="text-muted mb-0">Manage user accounts and moderation tools.</p>
        </div>

        <form onSubmit={loginAdmin}>
          <div className="mb-3">
            <label className="form-label">Admin email</label>
            <input type="email" className="form-control" placeholder="Admin Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type="submit" className="btn btn-brand w-100">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <Link to="/">User login</Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;