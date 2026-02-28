interface AdminHeaderProps {
    title?: string;
    description?: string;
    action?: React.ReactNode;
}

export default function AdminHeader({
    title = 'Admin Dashboard',
    description,
    action,
}: AdminHeaderProps) {
    return (
        <div className="admin-header">
            <div className="admin-header-content">
                <h1>{title}</h1>
                {description && <p className="description">{description}</p>}
            </div>
            {action && <div className="admin-header-action">{action}</div>}
        </div>
    );
}
