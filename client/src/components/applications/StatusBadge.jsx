const STATUS_CLASS_MAP = {
    Applied: "status-applied",
    Shortlisted: "status-shortlisted",
    Interview: "status-interview",
    Selected: "status-selected",
    Rejected: "status-rejected"
};

const StatusBadge = ({ status }) => {
    const variantClass = STATUS_CLASS_MAP[status] || "status-applied";

    return (
        <span className={`status-badge ${variantClass}`}>
            {status || "Applied"}
        </span>
    );
};

export default StatusBadge;
