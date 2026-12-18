import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NotFound = () => {
    const { isAuthenticated } = useAuth();
    const targetPath = isAuthenticated ? "/dashboard" : "/login";

    return (
        <div className="auth-page">
            <div className="auth-card" style={{ textAlign: "center" }}>
                <h1 className="auth-title" style={{ fontSize: "2.25rem" }}>404</h1>
                <p className="auth-subtitle">The page you are looking for does not exist.</p>
                <Link to={targetPath} className="btn btn-primary">
                    {isAuthenticated ? "Back to Dashboard" : "Go to Login"}
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
