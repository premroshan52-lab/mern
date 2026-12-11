import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AtSign, BadgeCheck, LogOut, Shield, UserRound } from "lucide-react";
import { toast } from "sonner";
import PageHeading from "../components/PageHeading";
import { logoutUser } from "../services/UserApi";
import socket from "../services/socket";

function Profile({ user, setUser }) {
    const navigate = useNavigate();
    const [signingOut, setSigningOut] = useState(false);

    const handleLogout = async () => {
        setSigningOut(true);
        try {
            const result = await logoutUser();
            socket.disconnect();
            setUser(null);
            toast.success(result.message || "You’re signed out.");
            navigate("/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to log out. Please try again.");
            setSigningOut(false);
        }
    };

    const initials = user?.name?.trim()?.split(/\s+/).slice(0, 2).map((part) => part[0]).join("") || "S";

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="Your corner of campus"
                title="Your profile"
                description="The account details connected to your campus workspace."
            />
            <section className="profile-layout">
                <article className="surface-card profile-card">
                    <div className="profile-cover" />
                    <div className="profile-details">
                        <span className="profile-avatar">{initials}</span>
                        <div className="profile-name-row">
                            <div>
                                <h2>{user?.name}</h2>
                                <span className="status-pill"><BadgeCheck size={12} /> Campus member</span>
                            </div>
                        </div>
                        <div className="profile-info-list">
                            <div className="profile-info-row"><span className="profile-info-icon"><UserRound size={15} /></span><span><small>Name</small><strong>{user?.name || "—"}</strong></span></div>
                            <div className="profile-info-row"><span className="profile-info-icon"><AtSign size={15} /></span><span><small>Email address</small><strong>{user?.email || "—"}</strong></span></div>
                            <div className="profile-info-row"><span className="profile-info-icon"><Shield size={15} /></span><span><small>Access level</small><strong className="capitalize">{user?.role || "member"}</strong></span></div>
                        </div>
                        <p className="profile-note">Profile editing isn’t available through the current account service.</p>
                    </div>
                </article>
                <aside className="surface-card profile-security">
                    <span className="profile-info-icon"><Shield size={17} /></span>
                    <h2 className="section-title">Your account stays yours.</h2>
                    <p className="section-subtitle">Campus Commons uses your signed-in account to keep your workspace personal. Your session is managed securely by the marketplace.</p>
                    <button className="button-secondary profile-logout" type="button" onClick={handleLogout} disabled={signingOut}>
                        <LogOut size={15} /> {signingOut ? "Signing out…" : "Sign out"}
                    </button>
                </aside>
            </section>
        </div>
    );
}

export default Profile;
