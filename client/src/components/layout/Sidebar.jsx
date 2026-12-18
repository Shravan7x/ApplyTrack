import { Briefcase, LayoutDashboard, FileText, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = ({ isOpen, onClose }) => {
    const { logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        onClose?.();
    };

    return (
        <>
            <div
                className={`sidebar-backdrop ${isOpen ? "open" : ""}`}
                onClick={onClose}
                aria-hidden="true"
            />
            <aside className={`sidebar ${isOpen ? "open" : ""}`}>
                <div>
                    <div className="sidebar-brand">
                        <Briefcase size={22} />
                        <span>ApplyTrack</span>
                    </div>

                    <nav className="sidebar-nav" aria-label="Main navigation">
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
                            onClick={onClose}
                        >
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </NavLink>

                        <NavLink
                            to="/applications"
                            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
                            onClick={onClose}
                        >
                            <FileText size={18} />
                            <span>Applications</span>
                        </NavLink>
                    </nav>
                </div>

                <button
                    type="button"
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </aside>
        </>
    );
};

export default Sidebar;
