import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const loginAdmin = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/admin/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem("adminToken", res.data.token);

            alert(res.data.message);

            navigate("/admin/dashboard");

        } catch (err) {

            alert(err.response?.data?.message || "Admin Login Failed");

        }

    };

    return (

        <div
            style={{
                width: "400px",
                margin: "50px auto",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                textAlign: "center",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}
        >

            <h1>Admin Login</h1>

            <form onSubmit={loginAdmin}>

                <input
                    type="email"
                    placeholder="Admin Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    required
                    style={{
                        width:"100%",
                        padding:"10px",
                        marginBottom:"15px"
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                    style={{
                        width:"100%",
                        padding:"10px",
                        marginBottom:"15px"
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width:"100%",
                        padding:"10px",
                        background:"#ff4d6d",
                        color:"white",
                        border:"none",
                        cursor:"pointer",
                        borderRadius:"5px"
                    }}
                >
                    Login
                </button>

            </form>

            <br />

            <Link to="/">
                User Login
            </Link>

        </div>

    );

}

export default AdminLogin;