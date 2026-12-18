import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="surface-card">
            <h2 style={{ marginTop: 0 }}>Welcome, {user?.name}</h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: 0 }}>
                Your session is active. The Dashboard UI will be implemented in the next phase.
            </p>
        </div>
    );
};

export default Dashboard;
