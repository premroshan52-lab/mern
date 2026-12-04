import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/UserApi";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (success) {

            const timer = setTimeout(() => {
                navigate("/dashboard");
            }, 2000);

            return () => clearTimeout(timer);
        }

    }, [success, navigate]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setMessage("");
    };

    const handleLogin = async (e) => {

        e.preventDefault();

        if (loading) return;

        setMessage("");
        setSuccess(false);

        if (
            !formData.email.trim() ||
            !formData.password.trim()
        ) {
            setMessage("Email and password are required");
            return;
        }

        setLoading(true);

        try {

            const data = await loginUser(formData);

            setSuccess(true);

            setMessage(
                data.message || "Login successful!"
            );

        } catch (error) {

            setSuccess(false);

            if (!error.response) {

                setMessage("Unable to connect to server");

            } else {

                setMessage(
                    error.response.data?.message ||
                    "Login failed"
                );
            }

            setLoading(false);
        }
    };

    return (

        <div className="flex justify-center items-center min-h-[75vh]">

            <div className="bg-white p-8 rounded-xl shadow w-full max-w-md text-black">

                <h2 className="text-2xl font-bold mb-6">
                    Login
                </h2>

                <form onSubmit={handleLogin}>

                    <label htmlFor="email">Email</label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full border p-3 rounded mb-4"
                        disabled={loading}
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="w-full border p-3 rounded mb-4"
                        autoComplete="current-password"
                        disabled={loading}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {success
                            ? "Logged in"
                            : loading
                                ? "Logging in..."
                                : "Login"}
                    </button>

                </form>

                {message && (

                    <div
                        role="status"
                        className={`mt-4 p-3 rounded border ${
                            success
                                ? "bg-green-100 text-green-700 border-green-300"
                                : "bg-red-100 text-red-700 border-red-300"
                        }`}
                    >
                        {message}
                    </div>

                )}

                <p className="mt-4 text-center">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-blue-600 font-medium"
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Login;