import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("adminToken");

        navigate("/");

    };

    return (

        <nav
            style={{
                backgroundColor: "#ff4d6d",
                padding: "15px 30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "white"
            }}
        >

            <h2 style={{ margin: 0 }}>
                ❤️ Dating App
            </h2>

            <div>

                <Link
                    to="/dashboard"
                    style={{
                        color: "white",
                        textDecoration: "none",
                        marginRight: "20px",
                        fontWeight: "bold"
                    }}
                >
                    Dashboard
                </Link>

                {user && (

                    <Link
                        to={`/profile/${user._id}`}
                        style={{
                            color: "white",
                            textDecoration: "none",
                            marginRight: "20px",
                            fontWeight: "bold"
                        }}
                    >
                        My Profile
                    </Link>

                )}

                <Link
                    to="/matches"
                    style={{
                        color: "white",
                        textDecoration: "none",
                        marginRight: "20px",
                        fontWeight: "bold"
                    }}
                >
                    ❤️ Matches
                </Link>

                <Link
                    to="/register"
                    style={{
                        color: "white",
                        textDecoration: "none",
                        marginRight: "20px",
                        fontWeight: "bold"
                    }}
                >
                    Register
                </Link>


                <button
                    onClick={logout}
                    style={{
                        backgroundColor: "white",
                        color: "#ff4d6d",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;