import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/UserApi";

function Login({ setUser }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const data = await loginUser({
                email,
                password
            });

            setUser(data.user);
            alert(data.message);

            navigate(
                data.user.role === "admin"
                    ? "/admin"
                    : "/products"
            );

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <form
            onSubmit={handleLogin}
            className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4"
        >
            <h2 className="text-2xl font-bold">Login</h2>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 w-full rounded"
                required
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 w-full rounded"
                required
            />

            <button className="bg-blue-600 text-white p-2 w-full rounded">
                Login
            </button>

            <p className="text-red-600">{message}</p>
        </form>
    );
}

export default Login;