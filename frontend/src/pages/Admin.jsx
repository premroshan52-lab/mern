import { useState, useEffect } from "react";

import {
    getAllUsers,
    deleteUser
} from "../services/UserApi";

function Admin() {

    const [users, setUsers] = useState([]);
    const [message, setMessage] = useState("");

    const fetchUsers = async () => {
        try {
            setUsers(await getAllUsers());
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to fetch users"
            );
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this user?")) return;

        try {
            const data = await deleteUser(id);
            setMessage(data.message);
            fetchUsers();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Delete failed"
            );
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">
                Admin Dashboard
            </h2>

            <p className="mb-4">Total Users: {users.length}</p>

            <p className="mb-4">{message}</p>

            <div className="overflow-x-auto">
                <table className="w-full bg-white border">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-3">Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id} className="border text-center">
                                <td className="p-3">{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                                <td>
                                    <button
                                        onClick={() => handleDelete(user._id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Admin;