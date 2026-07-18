import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Matches() {

    const [matches, setMatches] = useState([]);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        getMatches();
    }, []);

    const getMatches = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(
                `http://localhost:5000/api/users/matches/${user._id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setMatches(res.data);

        } catch (err) {

            console.log(err);

            alert("Unable to Load Matches");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container">

                <h1>❤️ My Matches</h1>

                {matches.length === 0 ? (

                    <h3>No Matches Yet</h3>

                ) : (

                    matches.map((match) => (

                        <div
                            key={match._id}
                            className="card"
                        >

                            <img
                                src={
                                    match.profileImage ||
                                    "https://via.placeholder.com/120"
                                }
                                alt={match.name}
                                className="profile-img"
                            />

                            <h2>{match.name}</h2>

                            <p><strong>Age:</strong> {match.age}</p>

                            <p><strong>Gender:</strong> {match.gender}</p>

                            <p><strong>Location:</strong> {match.location}</p>

                            <p><strong>Bio:</strong> {match.bio}</p>

                        </div>

                    ))

                )}

            </div>

        </>

    );

}

export default Matches;