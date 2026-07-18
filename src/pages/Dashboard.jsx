import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import UserCard from "../components/UserCard";

function Dashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [location, setLocation] = useState("");

  const loggedUser = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!loggedUser) {
      navigate("/login");
      return;
    }

    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: token },
      });

      setUsers(res.data);
    } catch (err) {
      console.log(err);
      alert("Unable to load users.");
    }
  };

  const searchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      if (location.trim() === "") {
        getUsers();
        return;
      }

      const res = await axios.get(`http://localhost:5000/api/users/search?location=${location}`, {
        headers: { Authorization: token },
      });

      setUsers(res.data);
    } catch (err) {
      alert("Search Failed");
    }
  };

  const likeUser = async (likedUserId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/users/like",
        { userId: loggedUser._id, likedUserId },
        { headers: { Authorization: token } }
      );

      alert(res.data.message);
      getUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to Like User");
    }
  };

  return (
    <>
      <Navbar />
      <div className="app-shell py-4">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
          <div>
            <span className="section-pill">Discover people</span>
            <h1 className="h2 fw-bold mt-2 mb-2">Find your next connection</h1>
            <p className="text-muted mb-0">Browse fresh profiles and filter by location to meet people nearby.</p>
          </div>

          <div className="card border-0 shadow-sm p-3" style={{ minWidth: "280px" }}>
            <label className="form-label small mb-2">Search by location</label>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search by Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <button className="btn btn-brand" onClick={searchUsers}>
                Search
              </button>
            </div>
          </div>
        </div>

        {users.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h3 className="h5 mb-2">No users found.</h3>
            <p className="text-muted mb-0">Try a different location or check back soon.</p>
          </div>
        ) : (
          <div className="row g-4">
            {users
              .filter((user) => user._id !== loggedUser?._id)
              .map((user) => (
                <div className="col-md-6 col-lg-4" key={user._id}>
                  <UserCard
                    user={user}
                    onViewProfile={(id) => navigate(`/profile/${id}`)}
                    onLike={likeUser}
                  />
                </div>
              ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;