import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            res.status(401);
            return next(new Error("Not authorized, please log in"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId);

        if (!user) {
            res.status(401);
            return next(new Error("Not authorized, user not found"));
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
};

export default protect;
