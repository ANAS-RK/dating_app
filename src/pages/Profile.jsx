import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Profile() {

    const { id } = useParams();
    const navigate = useNavigate();

    const loggedUser = JSON.parse(localStorage.getItem("user"));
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
        profileImage: ""
    });

    useEffect(() => {
        getProfile();
    }, []);

    const getProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(
                `http://localhost:5000/api/users/${id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setUser({
                ...res.data,
                phone: res.data.phone || "",
                interests: Array.isArray(res.data.interests)
                    ? res.data.interests.join(", ")
                    : ""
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
                    interests: user.interests
                        .split(",")
                        .map((item) => item.trim())
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            alert("Profile Updated Successfully");

        } catch (err) {

            alert(err.response?.data?.message || "Update Failed");

        }

    };

    return (

        <div
            style={{
                width: "500px",
                margin: "30px auto",
                border: "1px solid #ccc",
                padding: "20px",
                borderRadius: "10px"
            }}
        >

            <h2>
                {isOwner ? "My Profile" : `${user.name}'s Profile`}
            </h2>

            {user.profileImage && (
                <img
                    src={user.profileImage}
                    alt={user.name}
                    style={{
                        width: "150px",
                        height: "150px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        display: "block",
                        margin: "0 auto 20px"
                    }}
                />
            )}

            <form onSubmit={updateProfile}>

                <input
                    type="text"
                    value={user.name}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, name: e.target.value })
                    }
                    placeholder="Name"
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="number"
                    value={user.age}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, age: e.target.value })
                    }
                    placeholder="Age"
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="text"
                    value={user.gender}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, gender: e.target.value })
                    }
                    placeholder="Gender"
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="text"
                    value={user.location}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, location: e.target.value })
                    }
                    placeholder="Location"
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="tel"
                    value={user.phone}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, phone: e.target.value })
                    }
                    placeholder="Phone Number"
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <textarea
                    value={user.bio}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, bio: e.target.value })
                    }
                    placeholder="Bio"
                    rows="4"
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="text"
                    value={user.interests}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, interests: e.target.value })
                    }
                    placeholder="Interests"
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="text"
                    value={user.profileImage}
                    disabled={!isOwner}
                    onChange={(e) =>
                        setUser({ ...user, profileImage: e.target.value })
                    }
                    placeholder="Profile Image URL"
                    style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
                />

                {isOwner && (
                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "12px",
                            background: "#ff4d6d",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}
                    >
                        Update Profile
                    </button>
                )}

            </form>

            <br />

            <button
                onClick={() => navigate("/dashboard")}
                style={{
                    width: "100%",
                    padding: "12px"
                }}
            >
                Back to Dashboard
            </button>

        </div>

    );

}

export default Profile;