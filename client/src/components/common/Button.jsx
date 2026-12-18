const Button = ({
    children,
    type = "button",
    variant = "primary",
    fullWidth = false,
    loading = false,
    disabled = false,
    className = "",
    ...props
}) => {
    const classes = [
        "btn",
        `btn-${variant}`,
        fullWidth ? "btn-full" : "",
        className
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            type={type}
            className={classes}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <span className="spinner spinner-sm" aria-hidden="true" />}
            {children}
        </button>
    );
};

export default Button;
