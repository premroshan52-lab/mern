import { useState } from "react";
import { registerUser } from "../services/UserApi";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const data = await registerUser(form);

            setMessage(data.message);

            setForm({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <form
            onSubmit={handleRegister}
            className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4"
        >
            <h2 className="text-2xl font-bold">Register</h2>

            <input
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="border p-2 w-full"
                required
            />

            <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="border p-2 w-full"
                required
            />

            <input
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="border p-2 w-full"
                minLength={8}
                required
            />

            <button className="bg-blue-600 text-white p-2 w-full rounded">
                Register
            </button>

            <p>{message}</p>
        </form>
    );
}

export default Register;