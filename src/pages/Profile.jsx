import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const loggedUser = JSON.parse(localStorage.getItem("user") || "null");
  const isOwner = loggedUser && loggedUser._id === id;

  const [user, setUser] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    location: "",
    phone: "",
    bio: "",
    interests: "",
    profileImage: "",
  });

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/users/${id}`, {
        headers: { Authorization: token },
      });

      setUser({
        ...res.data,
        phone: res.data.phone || "",
        interests: Array.isArray(res.data.interests) ? res.data.interests.join(", ") : "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    if (!isOwner) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/users/profile/${id}`,
        {
          ...user,
          interests: user.interests.split(",").map((item) => item.trim()),
        },
        { headers: { Authorization: token } }
      );

      alert("Profile Updated Successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Update Failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="app-shell py-4">
        <div className="card profile-card border-0 p-4 p-md-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
            <div>
              <span className="section-pill">Profile</span>
              <h2 className="h3 fw-bold mt-2 mb-1">{isOwner ? "My Profile" : `${user.name}'s Profile`}</h2>
              <p className="text-muted mb-0">Keep your personal details polished and inviting.</p>
            </div>
            <button className="btn btn-outline-brand" onClick={() => navigate("/dashboard")}>
              Back to dashboard
            </button>
          </div>

          <div className="row g-4 align-items-start">
            <div className="col-lg-4 text-center">
              {user.profileImage ? (
                <img src={user.profileImage} alt={user.name} className="profile-img-lg mx-auto mb-3" />
              ) : (
                <div className="profile-img-lg mx-auto mb-3 d-flex align-items-center justify-content-center bg-light text-muted fw-bold">
                  {user.name || "Profile"}
                </div>
              )}
              <h3 className="h5 fw-bold">{user.name || "Your profile"}</h3>
              <p className="text-muted mb-0">{user.location || "Add your location"}</p>
            </div>

            <div className="col-lg-8">
              <form onSubmit={updateProfile}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" value={user.name} disabled={!isOwner} onChange={(e) => setUser({ ...user, name: e.target.value })} placeholder="Name" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Age</label>
                    <input type="number" className="form-control" value={user.age} disabled={!isOwner} onChange={(e) => setUser({ ...user, age: e.target.value })} placeholder="Age" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Gender</label>
                    <input type="text" className="form-control" value={user.gender} disabled={!isOwner} onChange={(e) => setUser({ ...user, gender: e.target.value })} placeholder="Gender" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Location</label>
                    <input type="text" className="form-control" value={user.location} disabled={!isOwner} onChange={(e) => setUser({ ...user, location: e.target.value })} placeholder="Location" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-control" value={user.phone} disabled={!isOwner} onChange={(e) => setUser({ ...user, phone: e.target.value })} placeholder="Phone Number" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Bio</label>
                    <textarea className="form-control" value={user.bio} disabled={!isOwner} onChange={(e) => setUser({ ...user, bio: e.target.value })} placeholder="Bio" rows="4" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Interests</label>
                    <input type="text" className="form-control" value={user.interests} disabled={!isOwner} onChange={(e) => setUser({ ...user, interests: e.target.value })} placeholder="Interests" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Profile Image URL</label>
                    <input type="text" className="form-control" value={user.profileImage} disabled={!isOwner} onChange={(e) => setUser({ ...user, profileImage: e.target.value })} placeholder="Profile Image URL" />
                  </div>
                </div>

                {isOwner && (
                  <button type="submit" className="btn btn-brand w-100 mt-4">
                    Update Profile
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;