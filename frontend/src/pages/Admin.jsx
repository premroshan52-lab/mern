import { useEffect, useState } from "react";
import { ArrowRight, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";
import { getAllUsers } from "../services/UserApi";

function Admin() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    const loadUsers = async () => {
        try {
            const data = await getAllUsers();
            if (!Array.isArray(data)) throw new Error("The user list could not be read.");
            setUsers(data);
            setLoadError("");
        } catch (error) {
            const message = error.response?.data?.message || error.message || "Unable to load community overview.";
            setLoadError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void Promise.resolve().then(loadUsers);
    }, []);

    const memberCount = users.filter((user) => user.role === "member").length;
    const adminCount = users.filter((user) => user.role === "admin").length;
    const recentUsers = [...users]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5);

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="Stewarding the shared space"
                title="Community overview"
                description="A small snapshot of registered accounts, fetched from the existing member directory."
                actions={<Link className="button-primary" to="/users">Manage people <ArrowRight size={14} /></Link>}
            />
            <section className="metric-grid admin-metrics">
                <article className="metric-card"><div className="metric-card-head"><span className="metric-label">Registered accounts</span><span className="metric-icon"><UsersRound size={16} /></span></div><strong className="metric-value">{loading ? "—" : users.length}</strong></article>
                <article className="metric-card"><div className="metric-card-head"><span className="metric-label">Community members</span><span className="metric-icon"><UsersRound size={16} /></span></div><strong className="metric-value">{loading ? "—" : memberCount}</strong></article>
                <article className="metric-card"><div className="metric-card-head"><span className="metric-label">Administrators</span><span className="metric-icon"><ShieldCheck size={16} /></span></div><strong className="metric-value">{loading ? "—" : adminCount}</strong></article>
            </section>
            <section className="surface-card admin-welcome">
                <span className="admin-welcome-icon"><ShieldCheck size={21} /></span>
                <div><h2 className="section-title">Thanks for looking after the community.</h2><p className="section-subtitle">Role controls are enforced by the existing API. Use the directory to review member accounts.</p></div>
                <Link className="text-link" to="/users">Open directory <ArrowRight size={14} /></Link>
            </section>
            <section className="surface-card directory-panel">
                <div className="directory-header">
                    <div><h2 className="section-title">Recently registered</h2><p className="section-subtitle">Most recently returned by the member directory.</p></div>
                    <span className="mini-count">{loading ? "…" : recentUsers.length}</span>
                </div>
                {loading ? (
                    <div className="directory-loading">{[1, 2, 3].map((row) => <div className="skeleton directory-skeleton" key={row} />)}</div>
                ) : loadError ? (
                    <EmptyState icon={UsersRound} title="Community data couldn’t load" description={loadError} action={<button className="button-secondary" type="button" onClick={() => { setLoading(true); void loadUsers(); }}>Try again</button>} />
                ) : recentUsers.length ? (
                    <div className="admin-recent-list">
                        {recentUsers.map((person) => (
                            <div className="admin-person" key={person._id}>
                                <span className="avatar">{person.name?.trim()?.slice(0, 1) || "C"}</span>
                                <span className="recent-product-copy"><strong>{person.name}</strong><span>{person.email}</span></span>
                                <span className={`role-chip ${person.role === "admin" ? "role-admin" : ""}`}>{person.role}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState icon={UsersRound} title="No accounts yet" description="As the community grows, registered members will show up here." />
                )}
            </section>
        </div>
    );
}

export default Admin;
