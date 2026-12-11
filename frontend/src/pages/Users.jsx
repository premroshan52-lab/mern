import { useEffect, useMemo, useState } from "react";
import { Search, ShieldCheck, Trash2, UsersRound } from "lucide-react";
import { toast } from "sonner";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";
import { deleteUser, getAllUsers } from "../services/UserApi";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [loadError, setLoadError] = useState("");

    const loadUsers = async () => {
        try {
            const data = await getAllUsers();
            if (!Array.isArray(data)) throw new Error("The user list could not be read.");
            setUsers(data);
            setLoadError("");
        } catch (error) {
            const message = error.response?.data?.message || error.message || "Unable to load people.";
            setLoadError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { void Promise.resolve().then(loadUsers); }, []);

    const filteredUsers = useMemo(() => {
        const query = search.trim().toLowerCase();
        return users.filter((user) => !query || [user.name, user.email, user.role].some((value) => String(value || "").toLowerCase().includes(query)));
    }, [users, search]);

    const removeUser = async (person) => {
        if (!window.confirm(`Remove ${person.name} from the campus community?`)) return;
        try {
            const result = await deleteUser(person._id);
            setUsers((current) => current.filter((user) => user._id !== person._id));
            toast.success(result.message || "Member removed.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to remove this member.");
        }
    };

    const adminCount = users.filter((user) => user.role === "admin").length;
    const memberCount = users.filter((user) => user.role === "member").length;

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="The people who make this place"
                title="Community directory"
                description="View the accounts registered with Campus Commons. Admin access stays protected."
            />
            <section className="metric-grid user-metrics">
                <article className="metric-card"><div className="metric-card-head"><span className="metric-label">Registered accounts</span><span className="metric-icon"><UsersRound size={16} /></span></div><strong className="metric-value">{loading ? "—" : users.length}</strong></article>
                <article className="metric-card"><div className="metric-card-head"><span className="metric-label">Community members</span><span className="metric-icon"><UsersRound size={16} /></span></div><strong className="metric-value">{loading ? "—" : memberCount}</strong></article>
                <article className="metric-card"><div className="metric-card-head"><span className="metric-label">Administrators</span><span className="metric-icon"><ShieldCheck size={16} /></span></div><strong className="metric-value">{loading ? "—" : adminCount}</strong></article>
            </section>
            <section className="surface-card directory-panel">
                <div className="directory-header">
                    <div><h2 className="section-title">People</h2><p className="section-subtitle">Only administrator accounts can remove a member.</p></div>
                    <label className="directory-search"><Search size={15} /><input aria-label="Search users" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search people" /></label>
                </div>
                {loading ? (
                    <div className="directory-loading">{[1, 2, 3].map((row) => <div className="skeleton directory-skeleton" key={row} />)}</div>
                ) : loadError ? (
                    <EmptyState icon={UsersRound} title="The directory couldn’t load" description={loadError} action={<button className="button-secondary" type="button" onClick={() => { setLoading(true); void loadUsers(); }}>Try again</button>} />
                ) : filteredUsers.length ? (
                    <div className="table-wrap">
                        <table className="data-table">
                            <thead><tr><th>Member</th><th>Email</th><th>Role</th><th>Access</th></tr></thead>
                            <tbody>
                                {filteredUsers.map((person) => (
                                    <tr key={person._id}>
                                        <td><span className="directory-person"><span className="avatar">{person.name?.trim()?.slice(0, 1) || "C"}</span><strong>{person.name}</strong></span></td>
                                        <td>{person.email}</td>
                                        <td><span className={`role-chip ${person.role === "admin" ? "role-admin" : ""}`}>{person.role}</span></td>
                                        <td>{person.role === "admin"
                                            ? <span className="protected-label"><ShieldCheck size={13} /> Protected</span>
                                            : <button className="table-action" type="button" onClick={() => removeUser(person)}><Trash2 size={13} /> Remove</button>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <EmptyState icon={UsersRound} title={search ? "No one by that name" : "No registered accounts"} description={search ? "Try a different name, email or role." : "Registered community members will appear here."} />
                )}
            </section>
        </div>
    );
}

export default Users;
