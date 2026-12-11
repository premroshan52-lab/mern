import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    Activity,
    BookOpenCheck,
    ChevronLeft,
    ChevronRight,
    CirclePlus,
    ClipboardList,
    LayoutDashboard,
    LogOut,
    MessageCircle,
    Package,
    ShieldCheck,
    ShoppingBag,
    ShoppingCart,
    Sparkles,
    Users,
} from "lucide-react";
import { toast } from "sonner";
import { logoutUser } from "../services/UserApi";
import socket from "../services/socket";

const primaryLinks = [
    { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
];

const marketplaceLinks = [
    { to: "/products", label: "Browse finds", icon: Package },
    { to: "/sell-product", label: "List an item", icon: CirclePlus },
    { to: "/cart", label: "Saved finds", icon: ShoppingCart },
    { to: "/orders", label: "Purchase history", icon: ClipboardList },
];

const workspaceLinks = [
    { to: "/tasks", label: "AI task studio", icon: Sparkles },
    { to: "/activity", label: "Campus pulse", icon: Activity },
    { to: "/chat", label: "Common room", icon: MessageCircle },
];

function Sidebar({ user, setUser, mobileOpen, onNavigate }) {
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = async () => {
        try {
            await logoutUser();
            socket.disconnect();
            setUser(null);
            onNavigate();
            navigate("/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to log out. Please try again.");
        }
    };

    const renderLinks = (links) => links.map(({ to, label, icon: Icon }) => (
        <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            onClick={onNavigate}
            className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
        >
            <Icon size={17} strokeWidth={1.8} />
            <span>{label}</span>
        </NavLink>
    ));

    return (
        <aside className={`sidebar${collapsed ? " collapsed" : ""}${mobileOpen ? " mobile-open" : ""}`}>
            <nav aria-label="Main navigation">
                <div className="sidebar-section">
                    <span className="sidebar-label">YOUR SPACE</span>
                    {renderLinks(primaryLinks)}
                    <NavLink
                        to="/"
                        end
                        title={collapsed ? "Campus home" : undefined}
                        onClick={onNavigate}
                        className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                    >
                        <ShoppingBag size={17} strokeWidth={1.8} />
                        <span>Campus home</span>
                    </NavLink>
                </div>
                <div className="sidebar-section">
                    <span className="sidebar-label">THE MARKET</span>
                    {renderLinks(marketplaceLinks)}
                </div>
                <div className="sidebar-section">
                    <span className="sidebar-label">TOGETHER</span>
                    {renderLinks(workspaceLinks)}
                </div>
                <div className="sidebar-section">
                    <span className="sidebar-label">ACCOUNT</span>
                    <NavLink
                        to="/profile"
                        title={collapsed ? "Your profile" : undefined}
                        onClick={onNavigate}
                        className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                    >
                        <BookOpenCheck size={17} strokeWidth={1.8} />
                        <span>Your profile</span>
                    </NavLink>
                    {user?.role === "admin" && (
                        <>
                            <NavLink
                                to="/admin"
                                title={collapsed ? "Community overview" : undefined}
                                onClick={onNavigate}
                                className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                            >
                                <ShieldCheck size={17} strokeWidth={1.8} />
                                <span>Admin overview</span>
                            </NavLink>
                            <NavLink
                                to="/users"
                                title={collapsed ? "People directory" : undefined}
                                onClick={onNavigate}
                                className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                            >
                                <Users size={17} strokeWidth={1.8} />
                                <span>People directory</span>
                            </NavLink>
                        </>
                    )}
                </div>
            </nav>
            <div className="sidebar-bottom">
                <span className="avatar">{user?.name?.trim()?.slice(0, 1) || "S"}</span>
                <span className="sidebar-bottom-copy">
                    <strong>{user?.name}</strong>
                    <span>{user?.role}</span>
                </span>
                <button className="icon-button sidebar-logout" type="button" aria-label="Log out" onClick={handleLogout}>
                    <LogOut size={15} />
                </button>
            </div>
            <button
                type="button"
                className="collapse-button"
                onClick={() => setCollapsed((current) => !current)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
                {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
                <span className="collapse-label">{collapsed ? "Expand menu" : "Collapse menu"}</span>
            </button>
        </aside>
    );
}

export default Sidebar;
