import React from "react";

function UserCard({ user, onViewProfile, onLike }) {
  if (!user) {
    return null;
  }

  return (
    <div className="card h-100 border-0 shadow-sm card-hover">
      <div className="card-body text-center p-4">
        <img
          src={user.profileImage || "https://via.placeholder.com/120"}
          alt={user.name}
          className="profile-img mx-auto mb-3"
        />
        <h3 className="h5 fw-bold mb-2">{user.name}</h3>
        <p className="text-muted mb-1"><strong>Email:</strong> {user.email}</p>
        <p className="text-muted mb-1"><strong>Age:</strong> {user.age}</p>
        <p className="text-muted mb-1"><strong>Gender:</strong> {user.gender}</p>
        <p className="text-muted mb-3"><strong>Location:</strong> {user.location}</p>
        {user.bio && <p className="small text-muted">{user.bio}</p>}
        <div className="d-flex justify-content-center gap-2 mt-3">
          <button className="btn btn-outline-brand btn-sm" onClick={() => onViewProfile(user._id)}>
            View Profile
          </button>
          <button className="btn btn-brand btn-sm" onClick={() => onLike(user._id)}>
            ❤️ Like
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;