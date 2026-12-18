import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    BookmarkCheck,
    Briefcase,
    Calendar,
    CheckCircle2,
    Inbox,
    Plus,
    Send,
    XCircle
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api, { getErrorMessage } from "../services/api";
import { formatDate } from "../utils/formatDate";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import StatusBadge from "../components/applications/StatusBadge";

const STAT_CARDS = [
    { key: "total", label: "Total Applications", icon: Briefcase, iconClass: "stat-icon-total" },
    { key: "applied", label: "Applied", icon: Send, iconClass: "stat-icon-applied" },
    { key: "shortlisted", label: "Shortlisted", icon: BookmarkCheck, iconClass: "stat-icon-shortlisted" },
    { key: "interview", label: "Interview", icon: Calendar, iconClass: "stat-icon-interview" },
    { key: "selected", label: "Selected", icon: CheckCircle2, iconClass: "stat-icon-selected" },
    { key: "rejected", label: "Rejected", icon: XCircle, iconClass: "stat-icon-rejected" }
];

const INITIAL_STATS = {
    total: 0,
    applied: 0,
    shortlisted: 0,
    interview: 0,
    selected: 0,
    rejected: 0
};

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState(INITIAL_STATS);
    const [recentApplications, setRecentApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        let isMounted = true;

        const loadDashboardStats = async () => {
            try {
                const { data } = await api.get("/dashboard/stats");
                if (isMounted) {
                    setStats(data.stats || INITIAL_STATS);
                    setRecentApplications(data.recentApplications || []);
                    setError("");
                }
            } catch (err) {
                if (isMounted) {
                    setError(getErrorMessage(err, "Unable to load dashboard data."));
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadDashboardStats();

        return () => {
            isMounted = false;
        };
    }, [reloadCount]);

    const handleRetry = () => {
        setLoading(true);
        setError("");
        setReloadCount((prev) => prev + 1);
    };

    if (loading) {
        return <Loader text="Loading dashboard..." />;
    }

    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <div>
                    <h2 className="dashboard-welcome">Welcome back, {user?.name || "User"}</h2>
                    <p className="dashboard-subtitle">
                        Here is a summary of your current job search progress.
                    </p>
                </div>

                <Button onClick={() => navigate("/applications")}>
                    <Plus size={18} />
                    <span>Add Application</span>
                </Button>
            </div>

            {error && (
                <div className="alert alert-error" role="alert" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: 0 }}>
                    <span>{error}</span>
                    <Button variant="secondary" onClick={handleRetry} style={{ padding: "6px 12px" }}>
                        Retry
                    </Button>
                </div>
            )}

            <section className="stats-grid" aria-label="Application statistics">
                {STAT_CARDS.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div key={card.key} className="stat-card">
                            <div>
                                <div className="stat-label">{card.label}</div>
                                <div className="stat-value">{stats[card.key] ?? 0}</div>
                            </div>
                            <div className={`stat-icon ${card.iconClass}`} aria-hidden="true">
                                <Icon size={20} />
                            </div>
                        </div>
                    );
                })}
            </section>

            <section className="section-card" aria-label="Recent applications">
                <div className="section-header">
                    <h3 className="section-title">Recent Applications</h3>
                    {recentApplications.length > 0 && (
                        <Link to="/applications" className="section-link">
                            View all
                        </Link>
                    )}
                </div>

                {recentApplications.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon" aria-hidden="true">
                            <Inbox size={22} />
                        </div>
                        <h4 className="empty-state-title">No applications yet</h4>
                        <p className="empty-state-text">
                            Start tracking your job search by adding your first job application.
                        </p>
                        <Button onClick={() => navigate("/applications")}>
                            <Plus size={18} />
                            <span>Add Application</span>
                        </Button>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Position</th>
                                    <th>Application Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentApplications.map((app) => (
                                    <tr key={app._id}>
                                        <td className="cell-strong">{app.company}</td>
                                        <td>{app.position}</td>
                                        <td className="cell-muted">{formatDate(app.appliedDate)}</td>
                                        <td>
                                            <StatusBadge status={app.status} />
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

export default Dashboard;
