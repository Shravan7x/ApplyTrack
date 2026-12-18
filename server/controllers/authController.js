import User from "../models/User.js";
import generateToken, { getCookieOptions } from "../utils/generateToken.js";
import { seedSampleApplications } from "../seed.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const formatUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
});

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body || {};

        if (!name || !name.trim() || !email || !email.trim() || !password) {
            res.status(400);
            return next(new Error("Name, email, and password are required"));
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!EMAIL_REGEX.test(normalizedEmail)) {
            res.status(400);
            return next(new Error("Please provide a valid email address"));
        }

        if (password.length < 6) {
            res.status(400);
            return next(new Error("Password must be at least 6 characters"));
        }

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            res.status(409);
            return next(new Error("Email is already registered"));
        }

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password
        });

        // Pre-populate starter sample applications for every new user
        await seedSampleApplications(user._id);

        generateToken(res, user._id);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: formatUser(user)
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Authenticate user & set HTTP-only cookie
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !email.trim() || !password) {
            res.status(400);
            return next(new Error("Email and password are required"));
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail }).select("+password");

        if (!user || !(await user.comparePassword(password))) {
            res.status(401);
            return next(new Error("Invalid email or password"));
        }

        generateToken(res, user._id);

        res.status(200).json({
            success: true,
            message: "Login successful",
            user: formatUser(user)
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Logout user & clear auth cookie
// @route   POST /api/auth/logout
// @access  Public
export const logoutUser = (req, res) => {
    res.clearCookie("token", getCookieOptions());

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

// @desc    Get currently authenticated user
// @route   GET /api/auth/me
// @access  Private
export const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        user: formatUser(req.user)
    });
};
