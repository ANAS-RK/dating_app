import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsers();
    }, []);

    const getUsers = async () => {

        try {

            const token = localStorage.getItem("adminToken");

            const res = await axios.get(
                "http://localhost:5000/api/admin/dashboard",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setUsers(res.data);

        } catch (err) {

            alert(err.response?.data?.message || "Unable to Load Users");

        }

    };

    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("adminToken");

            await axios.delete(
                `http://localhost:5000/api/admin/delete/${id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            alert("User Deleted Successfully");

            getUsers();

        } catch (err) {

            alert(err.response?.data?.message || "Delete Failed");

        }

    };

    const logout = () => {

        localStorage.removeItem("adminToken");

        navigate("/admin");

    };

    return (

        <div style={{ padding: "20px" }}>

            <h1>Admin Dashboard</h1>

            <button
                onClick={logout}
                style={{
                    background: "red",
                    color: "white",
                    padding: "10px",
                    border: "none",
                    cursor: "pointer",
                    marginBottom: "20px"
                }}
            >
                Logout
            </button>

            <table
                border="1"
                cellPadding="10"
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Location</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {users.map((user) => (

                        <tr key={user._id}>

                            <td>{user.name}</td>

                            <td>{user.email}</td>

                            <td>{user.age}</td>

                            <td>{user.gender}</td>

                            <td>{user.location}</td>

                            <td>

                                <button
                                    style={{
                                        background: "red",
                                        color: "white",
                                        border: "none",
                                        padding: "8px",
                                        cursor: "pointer"
                                    }}
                                    onClick={() => deleteUser(user._id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default AdminDashboard;