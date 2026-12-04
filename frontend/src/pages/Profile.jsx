import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, logoutUser } from "../services/UserApi";

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        getProfile()
            .then((data) => setUser(data))
            .catch(() => setMessage("Unable to load profile"));

    }, []);

    useEffect(() => {

        if (success) {

            const timer = setTimeout(() => {
                navigate("/login");
            }, 2000);

            return () => clearTimeout(timer);
        }

    }, [success, navigate]);

    const handleLogout = async () => {

        setLoading(true);

        try {

            const data = await logoutUser();

            setSuccess(true);
            setMessage(data.message || "Logout successful!");

        } catch (error) {

            setSuccess(false);
            setMessage(
                error.response?.data?.message ||
                "Logout failed"
            );

            setLoading(false);
        }
    };

    return (

        <div className="bg-white p-6 rounded shadow max-w-md text-black">

            <h2 className="text-2xl font-bold mb-5">
                My Profile
            </h2>

            {user ? (

                <div className="space-y-4">

                    <p>
                        <b>Name:</b> {user.name}
                    </p>

                    <p>
                        <b>Email:</b> {user.email}
                    </p>

                    <button
                        onClick={handleLogout}
                        disabled={loading}
                        className="bg-red-600 text-white px-5 py-2 rounded disabled:opacity-50"
                    >
                        Logout
                    </button>

                </div>

            ) : (

                !message && <p>Loading profile...</p>

            )}

            {message && (

                <p role="status" className={`mt-4 p-3 rounded ${
                    success
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}>
                    {message}
                </p>

            )}

        </div>
    );
}

export default Profile;