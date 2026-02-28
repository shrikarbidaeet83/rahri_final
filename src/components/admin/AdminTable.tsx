interface AdminTableProps {
    columns: Array<{
        key: string;
        label: string;
        sortable?: boolean;
    }>;
    data: Array<Record<string, any>>;
    onRowClick?: (row: Record<string, any>) => void;
    loading?: boolean;
}

export const AdminTable: React.FC<AdminTableProps> = ({
    columns,
    data,
    onRowClick,
    loading,
}) => {
    if (loading) {
        return <div className="admin-table-loading">Loading...</div>;
    }

    if (!data || data.length === 0) {
        return <div className="admin-table-empty">No data available</div>;
    }

    return (
        <div className="admin-table-container">
            <table className="admin-table">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} className={col.sortable ? 'sortable' : ''}>
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, idx) => (
                        <tr
                            key={idx}
                            onClick={() => onRowClick?.(row)}
                            className={onRowClick ? 'clickable' : ''}
                        >
                            {columns.map((col) => (
                                <td key={col.key}>{row[col.key]}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
