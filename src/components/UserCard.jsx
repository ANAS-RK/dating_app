import React from "react";

function UserCard({ user, onViewProfile, onLike }) {

    if (!user) {
        return null;
    }

    return (
        <div className="card">

            <img
                src={
                    user.profileImage
                        ? user.profileImage
                        : "https://via.placeholder.com/120"
                }
                alt={user.name}
                className="profile-img"
            />

            <h2>{user.name}</h2>

            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Location:</strong> {user.location}</p>

            {user.bio && (
                <p><strong>Bio:</strong> {user.bio}</p>
            )}

            <button onClick={() => onViewProfile(user._id)}>
                View Profile
            </button>

            <button
                style={{ marginLeft: "10px" }}
                onClick={() => onLike(user._id)}
            >
                ❤️ Like
            </button>

        </div>
    );
}

export default UserCard;