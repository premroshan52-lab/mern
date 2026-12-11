import { Activity as ActivityIcon, Clock3, Radio } from "lucide-react";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";

function Activity({ activities = [], connected }) {
    const formatDate = (time) => {
        const date = new Date(time);
        return Number.isNaN(date.getTime())
            ? "Time unavailable"
            : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    };

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="The campus pulse"
                title="A little is always happening."
                description="Live updates from the shared campus space, as they happen."
                actions={<span className={`status-pill connection-pill${connected ? " is-live" : " is-offline"}`}><span className="status-dot" />{connected ? "Live connection" : "Reconnecting"}</span>}
            />
            <section className="surface-card activity-panel">
                <div className="panel-heading activity-panel-heading">
                    <div className="activity-title-wrap">
                        <span className="activity-title-icon"><Radio size={17} /></span>
                        <div>
                            <h2 className="section-title">Recent activity</h2>
                            <p className="section-subtitle">Updates shared by the workspace</p>
                        </div>
                    </div>
                    <span className="mini-count">{activities.length}</span>
                </div>
                {activities.length ? (
                    <div className="activity-timeline">
                        {activities.map((item, index) => (
                            <article className="activity-item" key={item.id || `${item.time}-${index}`}>
                                <span className="activity-marker"><ActivityIcon size={15} /></span>
                                <div className="activity-item-content">
                                    <p><strong>{item.name || "A campus member"}</strong> {item.action || "shared an update"}</p>
                                    <span className="activity-time"><Clock3 size={12} />{formatDate(item.time)}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        icon={ActivityIcon}
                        title="A calm moment on campus"
                        description={connected ? "When someone shares an update, you’ll see it appear here." : "We’re working to reconnect to live updates. New activity will show when the connection is back."}
                    />
                )}
            </section>
        </div>
    );
}

export default Activity;
