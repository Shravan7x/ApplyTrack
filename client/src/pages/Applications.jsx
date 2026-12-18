import { useEffect, useState } from "react";
import { Inbox, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import api, { getErrorMessage } from "../services/api";
import { formatDate } from "../utils/formatDate";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import StatusBadge from "../components/applications/StatusBadge";

const STATUS_OPTIONS = [
    { value: "All", label: "All Statuses" },
    { value: "Applied", label: "Applied" },
    { value: "Shortlisted", label: "Shortlisted" },
    { value: "Interview", label: "Interview" },
    { value: "Selected", label: "Selected" },
    { value: "Rejected", label: "Rejected" }
];

const SORT_OPTIONS = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" }
];

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [searchInput, setSearchInput] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    // Debounce search input to avoid excessive backend requests while typing
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchInput);
        }, 300);

        return () => clearTimeout(timer);
    }, [searchInput]);

    useEffect(() => {
        let isMounted = true;

        const fetchApplications = async () => {
            try {
                const params = { sort: sortOrder };
                if (debouncedSearch.trim()) {
                    params.search = debouncedSearch.trim();
                }
                if (statusFilter !== "All") {
                    params.status = statusFilter;
                }

                const { data } = await api.get("/applications", { params });
                if (isMounted) {
                    setApplications(data.applications || []);
                    setError("");
                }
            } catch (err) {
                if (isMounted) {
                    setError(getErrorMessage(err, "Unable to load applications."));
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchApplications();

        return () => {
            isMounted = false;
        };
    }, [debouncedSearch, statusFilter, sortOrder, reloadCount]);

    const handleRetry = () => {
        setLoading(true);
        setError("");
        setReloadCount((prev) => prev + 1);
    };

    const handleClearFilters = () => {
        setSearchInput("");
        setDebouncedSearch("");
        setStatusFilter("All");
        setSortOrder("newest");
        setLoading(true);
    };

    const hasActiveFilters = Boolean(searchInput.trim()) || statusFilter !== "All";

    return (
        <div className="applications-page">
            <div className="page-header">
                <div>
                    <h2 className="page-heading">Applications</h2>
                    <p className="page-subheading">
                        Search, filter, and manage your job applications.
                    </p>
                </div>

                <Button type="button" onClick={() => {}}>
                    <Plus size={18} />
                    <span>Add Application</span>
                </Button>
            </div>

            <div className="filters-bar" role="search" aria-label="Filter applications">
                <div className="search-input-box">
                    <Search size={18} className="search-icon" aria-hidden="true" />
                    <input
                        type="text"
                        className="form-input search-input"
                        placeholder="Search by company or position..."
                        value={searchInput}
                        onChange={(e) => {
                            setSearchInput(e.target.value);
                            setLoading(true);
                        }}
                        aria-label="Search by company or position"
                    />
                    {searchInput && (
                        <button
                            type="button"
                            className="search-clear-btn"
                            onClick={() => {
                                setSearchInput("");
                                setDebouncedSearch("");
                                setLoading(true);
                            }}
                            aria-label="Clear search"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <select
                    className="filter-select"
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(e.target.value);
                        setLoading(true);
                    }}
                    aria-label="Filter by status"
                >
                    {STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <select
                    className="filter-select"
                    value={sortOrder}
                    onChange={(e) => {
                        setSortOrder(e.target.value);
                        setLoading(true);
                    }}
                    aria-label="Sort applications"
                >
                    {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            {error && (
                <div
                    className="alert alert-error"
                    role="alert"
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: 0
                    }}
                >
                    <span>{error}</span>
                    <Button variant="secondary" onClick={handleRetry} style={{ padding: "6px 12px" }}>
                        Retry
                    </Button>
                </div>
            )}

            <section className="section-card" aria-label="Applications list">
                {loading ? (
                    <Loader text="Loading applications..." />
                ) : applications.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon" aria-hidden="true">
                            <Inbox size={22} />
                        </div>
                        <h3 className="empty-state-title">
                            {hasActiveFilters ? "No matching applications" : "No applications found"}
                        </h3>
                        <p className="empty-state-text">
                            {hasActiveFilters
                                ? "Try adjusting your search term or status filter."
                                : "You haven't added any job applications yet."}
                        </p>
                        {hasActiveFilters && (
                            <Button variant="secondary" onClick={handleClearFilters}>
                                Clear Filters
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Position</th>
                                    <th>Location</th>
                                    <th>Application Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map((app) => (
                                    <tr key={app._id}>
                                        <td className="cell-strong">{app.company}</td>
                                        <td>{app.position}</td>
                                        <td className="cell-muted">{app.location || "—"}</td>
                                        <td className="cell-muted">{formatDate(app.appliedDate)}</td>
                                        <td>
                                            <StatusBadge status={app.status} />
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    type="button"
                                                    className="icon-btn"
                                                    onClick={() => {}}
                                                    aria-label={`Edit ${app.company} application`}
                                                    title="Edit application"
                                                >
                                                    <Pencil size={16} />
                                                </button>
                                                <button
                                                    type="button"
                                                    className="icon-btn icon-btn-danger"
                                                    onClick={() => {}}
                                                    aria-label={`Delete ${app.company} application`}
                                                    title="Delete application"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Applications;
