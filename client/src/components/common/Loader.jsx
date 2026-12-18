const Loader = ({ text = "Loading...", fullScreen = false }) => {
    return (
        <div
            className={`loader-container ${fullScreen ? "loader-fullscreen" : ""}`}
            role="status"
            aria-live="polite"
        >
            <div className="spinner" />
            {text && <span>{text}</span>}
        </div>
    );
};

export default Loader;
