function PageHeading({ eyebrow, title, description, actions }) {
    return (
        <div className="page-heading">
            <div>
                {eyebrow && <span className="page-eyebrow">{eyebrow}</span>}
                <h1 className="page-title">{title}</h1>
                {description && <p className="page-description">{description}</p>}
            </div>
            {actions && <div className="page-heading-actions">{actions}</div>}
        </div>
    );
}

export default PageHeading;
