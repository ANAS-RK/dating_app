import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    gender: "",
    location: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/users/register", user);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="auth-shell d-flex align-items-center justify-content-center">
      <div className="auth-card card border-0 shadow-sm p-4 p-md-5">
        <div className="text-center mb-4">
          <span className="section-pill">New here</span>
          <h1 className="h3 fw-bold mt-3 mb-2">Create your account</h1>
          <p className="text-muted mb-0">Join the community and start connecting.</p>
        </div>

        <form onSubmit={registerUser}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label">Full name</label>
              <input type="text" className="form-control" name="name" placeholder="Full Name" value={user.name} onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" name="email" placeholder="Email" value={user.email} onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" name="password" placeholder="Password" value={user.password} onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input type="tel" className="form-control" name="phone" placeholder="Phone Number" value={user.phone} onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Age</label>
              <input type="number" className="form-control" name="age" placeholder="Age" value={user.age} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Gender</label>
              <select className="form-select" name="gender" value={user.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Location</label>
              <input type="text" className="form-control" name="location" placeholder="Location" value={user.location} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-brand w-100 mt-4">
            Register
          </button>
        </form>

        <div className="text-center mt-3">
          <Link to="/login">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;