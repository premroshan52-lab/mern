import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/UserApi";

function Navbar({ user, setUser }) {

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logoutUser();
            setUser(null);
            navigate("/login");
        } catch (error) {
            alert("Logout failed");
        }
    };

    return (
        <nav className="bg-gray-900 text-white p-4 flex flex-wrap justify-between items-center gap-3">

            <Link to="/" className="text-xl font-bold">
                Campus Marketplace
            </Link>

            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <span>
                            {user.name} ({user.role})
                        </span>

                        <button
                            onClick={handleLogout}
                            className="bg-red-500 px-3 py-1 rounded"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>

        </nav>
    );
}

export default Navbar;