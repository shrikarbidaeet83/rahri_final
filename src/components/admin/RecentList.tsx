interface DashboardItem {
  title: string;
  subtitle?: string;
}

interface Props {
  title: string;
  items: DashboardItem[];
}

const RecentList = ({ title, items }: Props) => {
  return (
    <div className="card dashboard-card">
      <h3 className="dashboard-card-title">{title}</h3>

      {items.length === 0 ? (
        <p className="text-muted">No data available</p>
      ) : (
        <ul className="dashboard-list">
          {items.map((item, index) => (
            <li key={index} className="dashboard-list-item">
              <div className="dashboard-item-title">
                {item.title}
              </div>

              {item.subtitle && (
                <div className="dashboard-item-subtitle">
                  {item.subtitle}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentList;
