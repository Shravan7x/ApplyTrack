import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const PAGE_TITLES = {
    "/dashboard": "Dashboard",
    "/applications": "Applications"
};

const getInitials = (name = "") => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const Navbar = ({ onMenuClick }) => {
    const { pathname } = useLocation();
    const { user } = useAuth();

    const pageTitle = PAGE_TITLES[pathname] || "ApplyTrack";

    return (
        <header className="navbar">
            <div className="navbar-left">
                <button
                    type="button"
                    className="navbar-menu-btn"
                    onClick={onMenuClick}
                    aria-label="Toggle navigation menu"
                >
                    <Menu size={20} />
                </button>
                <h1 className="navbar-title">{pageTitle}</h1>
            </div>

            <div className="navbar-user">
                <div className="navbar-user-info">
                    <div className="navbar-user-name">{user?.name || "User"}</div>
                    <div className="navbar-user-email">{user?.email || ""}</div>
                </div>
                <div className="navbar-avatar" aria-hidden="true">
                    {getInitials(user?.name)}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
