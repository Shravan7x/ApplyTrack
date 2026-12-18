import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Briefcase } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({ email: "", password: "" });
    const [fieldErrors, setFieldErrors] = useState({});
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFieldErrors((prev) => ({ ...prev, [name]: "" }));
        setApiError("");
    };

    const validate = () => {
        const errors = {};
        if (!formData.email.trim()) {
            errors.email = "Email is required";
        } else if (!EMAIL_REGEX.test(formData.email.trim())) {
            errors.email = "Please enter a valid email address";
        }

        if (!formData.password) {
            errors.password = "Password is required";
        }

        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errors = validate();
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setSubmitting(true);
        setApiError("");

        try {
            await login({
                email: formData.email.trim(),
                password: formData.password
            });
            navigate("/dashboard", { replace: true });
        } catch (error) {
            setApiError(getErrorMessage(error, "Unable to sign in. Please try again."));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="auth-brand-icon">
                        <Briefcase size={20} />
                    </div>
                    <span className="auth-brand-name">ApplyTrack</span>
                </div>

                <h1 className="auth-title">Welcome back</h1>
                <p className="auth-subtitle">Sign in to manage your job applications.</p>

                {apiError && (
                    <div className="alert alert-error" role="alert">
                        {apiError}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <Input
                        id="login-email"
                        name="email"
                        type="email"
                        label="Email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        error={fieldErrors.email}
                        autoComplete="email"
                        required
                    />

                    <Input
                        id="login-password"
                        name="password"
                        type="password"
                        label="Password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        error={fieldErrors.password}
                        autoComplete="current-password"
                        showPasswordToggle
                        required
                    />

                    <Button type="submit" fullWidth loading={submitting}>
                        {submitting ? "Signing in..." : "Login"}
                    </Button>
                </form>

                <p className="auth-footer">
                    Don&apos;t have an account? <Link to="/register">Create one</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
