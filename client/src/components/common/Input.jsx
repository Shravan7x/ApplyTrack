import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = ({
    id,
    label,
    type = "text",
    required = false,
    error = "",
    showPasswordToggle = false,
    className = "",
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password" && showPasswordToggle;
    const inputType = isPassword && showPassword ? "text" : type;

    return (
        <div className="form-group">
            {label && (
                <label htmlFor={id} className="form-label">
                    {label}
                    {required && <span className="form-required">*</span>}
                </label>
            )}

            <div className="input-wrapper">
                <input
                    id={id}
                    type={inputType}
                    className={[
                        "form-input",
                        error ? "input-error" : "",
                        isPassword ? "has-toggle" : "",
                        className
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    aria-invalid={Boolean(error)}
                    {...props}
                />

                {isPassword && (
                    <button
                        type="button"
                        className="password-toggle-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                )}
            </div>

            {error && <span className="field-error">{error}</span>}
        </div>
    );
};

export default Input;
