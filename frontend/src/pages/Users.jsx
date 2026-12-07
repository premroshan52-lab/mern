import { useState, useEffect } from "react";
import { getAllUsers, deleteUser } from "../services/UserApi";
import { UsersRound, Trash2, ShieldCheck } from "lucide-react";

function Users() {

    const [users, setUsers] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const data = await getAllUsers();
            setUsers(data);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to fetch users"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            const data = await deleteUser(id);
            setMessage(data.message);
            fetchUsers();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to delete user"
            );
        }
    };

    const adminCount = users.filter(
        user => user.role === "admin"
    ).length;

    const memberCount = users.filter(
        user => user.role === "member"
    ).length;

    return (
        <div className="p-4">

            <h1 className="text-3xl font-bold mb-2">
                User Management
            </h1>

            <p className="text-gray-500 mb-6">
                Manage Campus Marketplace users
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                <div className="bg-white p-5 rounded-lg shadow">
                    <UsersRound className="text-blue-600 mb-2" />

                    <p className="text-gray-500">Total Users</p>

                    <h2 className="text-3xl font-bold">
                        {users.length}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-lg shadow">
                    <ShieldCheck className="text-purple-600 mb-2" />

                    <p className="text-gray-500">Admins</p>

                    <h2 className="text-3xl font-bold">
                        {adminCount}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-lg shadow">
                    <UsersRound className="text-green-600 mb-2" />

                    <p className="text-gray-500">Members</p>

                    <h2 className="text-3xl font-bold">
                        {memberCount}
                    </h2>
                </div>

            </div>

            {message && (
                <p className="bg-gray-200 p-3 rounded mb-4">
                    {message}
                </p>
            )}

            <div className="bg-white rounded-lg shadow overflow-x-auto">

                <h2 className="text-xl font-bold p-4">
                    Registered Users
                </h2>

                <table className="w-full text-left">

                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">S.No</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan={5} className="p-5 text-center">
                                    Loading users...
                                </td>
                            </tr>
                        ) : users.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-5 text-center">
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            users.map((user, index) => (
                                <tr
                                    key={user._id}
                                    className="border-t hover:bg-gray-50"
                                >

                                    <td className="p-4">
                                        {index + 1}
                                    </td>

                                    <td className="p-4 font-medium">
                                        {user.name}
                                    </td>

                                    <td className="p-4">
                                        {user.email}
                                    </td>

                                    <td className="p-4">

                                        <span className={`px-3 py-1 rounded-full text-sm ${
                                            user.role === "admin"
                                                ? "bg-purple-100 text-purple-700"
                                                : "bg-green-100 text-green-700"
                                        }`}>
                                            {user.role}
                                        </span>

                                    </td>

                                    <td className="p-4">

                                        {user.role !== "admin" ? (
                                            <button
                                                onClick={() => handleDelete(user._id)}
                                                className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
                                        ) : (
                                            <span className="text-gray-400">
                                                Protected
                                            </span>
                                        )}

                                    </td>

                                </tr>
                            ))
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Users;