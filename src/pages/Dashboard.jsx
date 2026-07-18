import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import UserCard from "../components/UserCard";

function Dashboard() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [location, setLocation] = useState("");

    const loggedUser = JSON.parse(localStorage.getItem("user"));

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

            const res = await axios.get(
                "http://localhost:5000/api/users",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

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

            const res = await axios.get(
                `http://localhost:5000/api/users/search?location=${location}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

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
                {
                    userId: loggedUser._id,
                    likedUserId
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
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

            <div className="container">

                <h1>Dating App Dashboard</h1>

                <input
                    type="text"
                    placeholder="Search by Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <button onClick={searchUsers}>
                    Search
                </button>

                <br />
                <br />

                {users.length === 0 ? (

                    <h3>No users found.</h3>

                ) : (

                    users
                        .filter((user) => user._id !== loggedUser?._id)
                        .map((user) => (

                            <UserCard
                                key={user._id}
                                user={user}
                                onViewProfile={(id) =>
                                    navigate(`/profile/${id}`)
                                }
                                onLike={likeUser}
                            />

                        ))

                )}

            </div>

        </>

    );

}

export default Dashboard;