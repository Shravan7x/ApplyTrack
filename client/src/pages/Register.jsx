import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Briefcase } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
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
        if (!formData.name.trim()) {
            errors.name = "Full name is required";
        }

        if (!formData.email.trim()) {
            errors.email = "Email is required";
        } else if (!EMAIL_REGEX.test(formData.email.trim())) {
            errors.email = "Please enter a valid email address";
        }

        if (!formData.password) {
            errors.password = "Password is required";
        } else if (formData.password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }

        if (!formData.confirmPassword) {
            errors.confirmPassword = "Please confirm your password";
        } else if (formData.confirmPassword !== formData.password) {
            errors.confirmPassword = "Passwords do not match";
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
            await register({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password
            });
            navigate("/dashboard", { replace: true });
        } catch (error) {
            setApiError(getErrorMessage(error, "Unable to create account. Please try again."));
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

                <h1 className="auth-title">Create your account</h1>
                <p className="auth-subtitle">Start tracking your job applications in one place.</p>

                {apiError && (
                    <div className="alert alert-error" role="alert">
                        {apiError}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <Input
                        id="register-name"
                        name="name"
                        type="text"
                        label="Full Name"
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={handleChange}
                        error={fieldErrors.name}
                        autoComplete="name"
                        required
                    />

                    <Input
                        id="register-email"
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
                        id="register-password"
                        name="password"
                        type="password"
                        label="Password"
                        placeholder="Minimum 6 characters"
                        value={formData.password}
                        onChange={handleChange}
                        error={fieldErrors.password}
                        autoComplete="new-password"
                        showPasswordToggle
                        required
                    />

                    <Input
                        id="register-confirm-password"
                        name="confirmPassword"
                        type="password"
                        label="Confirm Password"
                        placeholder="Re-enter your password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        error={fieldErrors.confirmPassword}
                        autoComplete="new-password"
                        showPasswordToggle
                        required
                    />

                    <Button type="submit" fullWidth loading={submitting}>
                        {submitting ? "Creating account..." : "Register"}
                    </Button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
