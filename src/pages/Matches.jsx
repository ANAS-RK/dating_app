import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function Matches() {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    if (!storedUser) {
      navigate("/login");
      return;
    }

    getMatches();
  }, [navigate]);

  const getMatches = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const res = await axios.get("http://localhost:5000/api/users/matches", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMatches(res.data || []);
    } catch (err) {
      console.log(err);
      alert("Unable to load matches");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="app-shell py-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
          <div>
            <span className="section-pill">Your matches</span>
            <h1 className="h2 fw-bold mt-2 mb-1">People who liked you back</h1>
            <p className="text-muted mb-0">Keep the conversation moving with your best matches.</p>
          </div>
        </div>

        {loading ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h3 className="h5 mb-2">Loading matches...</h3>
          </div>
        ) : matches.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center">
            <h3 className="h5 mb-2">No matches yet</h3>
            <p className="text-muted mb-0">Start exploring profiles and send a few likes.</p>
          </div>
        ) : (
          <div className="row g-4">
            {matches.map((match) => (
              <div className="col-md-6 col-lg-4" key={match._id}>
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4 text-center">
                    <img src={match.profileImage || "https://via.placeholder.com/120"} alt={match.name} className="profile-img mx-auto mb-3" />
                    <h2 className="h5 fw-bold">{match.name}</h2>
                    <p className="text-muted mb-1"><strong>Age:</strong> {match.age}</p>
                    <p className="text-muted mb-1"><strong>Gender:</strong> {match.gender}</p>
                    <p className="text-muted mb-1"><strong>Location:</strong> {match.location}</p>
                    <p className="text-muted mb-0"><strong>Bio:</strong> {match.bio || "No bio yet"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Matches;