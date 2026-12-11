function EmptyState({ icon: Icon, title, description, action }) {
    return (
        <div className="empty-state">
            {Icon && <span className="empty-state-icon"><Icon size={22} strokeWidth={1.7} /></span>}
            <h2>{title}</h2>
            <p>{description}</p>
            {action}
        </div>
    );
}

export default EmptyState;
