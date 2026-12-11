import { Link, useLocation } from "react-router-dom";
import { Leaf, Menu, Moon, Sun } from "lucide-react";

const routeNames = {
    "/": "Welcome",
    "/dashboard": "Your campus, at a glance",
    "/products": "Campus marketplace",
    "/sell-product": "List something good",
    "/cart": "Your saved finds",
    "/orders": "Purchase history",
    "/tasks": "AI task studio",
    "/activity": "Campus pulse",
    "/chat": "The common room",
    "/profile": "Your profile",
    "/users": "People directory",
    "/admin": "Community overview",
    "/test": "Connection check",
    "/login": "Welcome back",
    "/register": "Join the community",
};

function Navbar({ user, theme, onToggleTheme, onToggleSidebar }) {
    const location = useLocation();
    const pageName = routeNames[location.pathname] || "Campus Commons";
    const initials = user?.name?.trim()?.slice(0, 1) || "S";

    return (
        <header className="topbar">
            <div className="topbar-left">
                {user && (
                    <button
                        className="icon-button mobile-menu-button"
                        type="button"
                        aria-label="Open navigation"
                        onClick={onToggleSidebar}
                    >
                        <Menu size={17} />
                    </button>
                )}
                <Link className="brand" to="/">
                    <span className="brand-mark"><Leaf size={19} strokeWidth={2.2} /></span>
                    <span className="brand-copy">
                        <strong>Campus Commons</strong>
                        <span>Good finds. Good company.</span>
                    </span>
                </Link>
                <span className="topbar-context">{pageName}</span>
            </div>
            <div className="topbar-actions">
                <button
                    className="icon-button theme-toggle"
                    type="button"
                    aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                    onClick={onToggleTheme}
                >
                    {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
                </button>
                {user ? (
                    <Link className="topbar-user" to="/profile">
                        <span className="avatar">{initials}</span>
                        <span className="topbar-user-copy">
                            <strong>{user.name}</strong>
                            <span>{user.role}</span>
                        </span>
                    </Link>
                ) : (
                    <div className="guest-actions">
                        <Link className="guest-login" to="/login">Log in</Link>
                        <Link className="button-primary guest-join" to="/register">Join campus</Link>
                    </div>
                )}
            </div>
        </header>
    );
}

export default Navbar;
