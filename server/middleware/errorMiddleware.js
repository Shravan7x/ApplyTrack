const errorMiddleware = (err, req, res, next) => {
    let statusCode =
        res.statusCode && res.statusCode !== 200
            ? res.statusCode
            : 500;
    let message = err.message || "Internal Server Error";

    // Handle invalid MongoDB ObjectId
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID format";
    }

    // Handle Mongoose validation errors
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map((item) => item.message)
            .join(", ");
    }

    // Handle MongoDB duplicate key errors (e.g. duplicate email)
    if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyValue || {})[0];
        message = field
            ? `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`
            : "Duplicate resource error";
    }

    // Handle JWT verification and expiration errors
    if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Invalid or expired authentication token";
    }

    // Avoid exposing internal server details in production
    if (statusCode === 500 && process.env.NODE_ENV === "production") {
        message = "Internal Server Error";
    }

    if (statusCode === 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorMiddleware;
