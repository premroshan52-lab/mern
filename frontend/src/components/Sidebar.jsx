import { NavLink, useNavigate } from "react-router-dom";

import {
    House,
    LayoutDashboard,
    Package,
    CirclePlus,
    ShoppingCart,
    ClipboardList,
    Sparkles,
    UserRound,
    Users,
    ShieldCheck,
    FlaskConical,
    LogOut,
    ShoppingBag,
    Activity,
    MessageCircle
} from "lucide-react";

import { logoutUser } from "../services/UserApi";
import socket from "../services/socket";

function Sidebar({ user, setUser }) {

    const navigate = useNavigate();

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-800"
        }`;

    const handleLogout = async () => {
        try {
            await logoutUser();

            socket.disconnect();

            setUser(null);

            navigate("/login");

        } catch (error) {
            alert("Logout failed");
        }
    };

    return (
        <aside className="w-full md:w-64 bg-gray-900 text-white p-4 flex flex-col">

            <div className="flex items-center gap-3 mb-6">

                <ShoppingBag
                    size={28}
                    className="text-blue-400"
                />

                <div>
                    <h2 className="font-bold">
                        Campus Marketplace
                    </h2>

                    <p className="text-xs text-gray-400">
                        Student Workspace
                    </p>
                </div>

            </div>

            <div className="space-y-1">

                <p className="text-xs text-gray-500 px-4">
                    GENERAL
                </p>

                <NavLink to="/" end className={linkStyle}>
                    <House size={19} />
                    Home
                </NavLink>

                <NavLink to="/dashboard" className={linkStyle}>
                    <LayoutDashboard size={19} />
                    Dashboard
                </NavLink>

                <p className="text-xs text-gray-500 px-4 pt-5">
                    MARKETPLACE
                </p>

                <NavLink to="/products" className={linkStyle}>
                    <Package size={19} />
                    Products
                </NavLink>

                <NavLink to="/sell-product" className={linkStyle}>
                    <CirclePlus size={19} />
                    Sell Product
                </NavLink>

                <NavLink to="/cart" className={linkStyle}>
                    <ShoppingCart size={19} />
                    My Cart
                </NavLink>

                <NavLink to="/orders" className={linkStyle}>
                    <ClipboardList size={19} />
                    My Orders
                </NavLink>

                <p className="text-xs text-gray-500 px-4 pt-5">
                    WORKSPACE
                </p>

                <NavLink to="/tasks" className={linkStyle}>
                    <Sparkles size={19} />
                    AI Tasks
                </NavLink>

                <NavLink to="/activity" className={linkStyle}>
                    <Activity size={19} />
                    Live Activity
                </NavLink>

                <NavLink to="/chat" className={linkStyle}>
                    <MessageCircle size={19} />
                    Workspace Chat
                </NavLink>

                <NavLink to="/profile" className={linkStyle}>
                    <UserRound size={19} />
                    My Profile
                </NavLink>

                {user?.role === "admin" && (
                    <>
                        <p className="text-xs text-gray-500 px-4 pt-5">
                            ADMINISTRATION
                        </p>

                        <NavLink to="/users" className={linkStyle}>
                            <Users size={19} />
                            Manage Users
                        </NavLink>

                        <NavLink to="/admin" className={linkStyle}>
                            <ShieldCheck size={19} />
                            Admin Dashboard
                        </NavLink>

                        <NavLink to="/test" className={linkStyle}>
                            <FlaskConical size={19} />
                            Test
                        </NavLink>
                    </>
                )}

            </div>

            <div className="mt-auto pt-6">

                <div className="border-t border-gray-700 pt-4 mb-3">

                    <p className="font-medium">
                        {user?.name}
                    </p>

                    <p className="text-sm text-gray-400 capitalize">
                        {user?.role}
                    </p>

                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 p-3 w-full rounded-lg text-red-400 hover:bg-gray-800"
                >
                    <LogOut size={19} />
                    Logout
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;