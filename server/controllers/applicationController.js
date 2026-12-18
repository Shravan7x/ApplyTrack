import mongoose from "mongoose";
import Application from "../models/Application.js";

const VALID_STATUSES = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];
const VALID_JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const validateApplicationFields = (body, { requireCore = false } = {}) => {
    const errors = [];

    if (requireCore || body.company !== undefined) {
        if (typeof body.company !== "string" || !body.company.trim()) {
            errors.push("Company name is required");
        }
    }

    if (requireCore || body.position !== undefined) {
        if (typeof body.position !== "string" || !body.position.trim()) {
            errors.push("Job position is required");
        }
    }

    if (body.status !== undefined && !VALID_STATUSES.includes(body.status)) {
        errors.push(`Status must be one of: ${VALID_STATUSES.join(", ")}`);
    }

    if (body.jobType !== undefined && !VALID_JOB_TYPES.includes(body.jobType)) {
        errors.push(`Job type must be one of: ${VALID_JOB_TYPES.join(", ")}`);
    }

    if (body.appliedDate !== undefined && body.appliedDate !== "") {
        const parsedDate = new Date(body.appliedDate);
        if (Number.isNaN(parsedDate.getTime())) {
            errors.push("Invalid application date");
        }
    }

    return errors;
};

// @desc    Create a new job application
// @route   POST /api/applications
// @access  Private
export const createApplication = async (req, res, next) => {
    try {
        const body = req.body || {};
        const errors = validateApplicationFields(body, { requireCore: true });

        if (errors.length > 0) {
            res.status(400);
            return next(new Error(errors.join(", ")));
        }

        const applicationData = {
            user: req.user._id,
            company: body.company.trim(),
            position: body.position.trim(),
            location: typeof body.location === "string" ? body.location.trim() : "",
            jobType: body.jobType || "Full-time",
            salary: typeof body.salary === "string" ? body.salary.trim() : "",
            jobUrl: typeof body.jobUrl === "string" ? body.jobUrl.trim() : "",
            status: body.status || "Applied",
            notes: typeof body.notes === "string" ? body.notes.trim() : ""
        };

        if (body.appliedDate) {
            applicationData.appliedDate = new Date(body.appliedDate);
        }

        const application = await Application.create(applicationData);

        res.status(201).json({
            success: true,
            message: "Application created successfully",
            application
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all applications for logged-in user (search, filter, sort)
// @route   GET /api/applications
// @access  Private
export const getApplications = async (req, res, next) => {
    try {
        const { search, status, sort } = req.query;
        const filter = { user: req.user._id };

        if (status && status !== "All") {
            if (!VALID_STATUSES.includes(status)) {
                res.status(400);
                return next(new Error(`Status filter must be one of: ${VALID_STATUSES.join(", ")}`));
            }
            filter.status = status;
        }

        if (search && search.trim()) {
            const regex = new RegExp(escapeRegex(search.trim()), "i");
            filter.$or = [{ company: regex }, { position: regex }];
        }

        const sortOrder =
            sort === "oldest"
                ? { appliedDate: 1, createdAt: 1 }
                : { appliedDate: -1, createdAt: -1 };

        const applications = await Application.find(filter).sort(sortOrder);

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get a single application belonging to logged-in user
// @route   GET /api/applications/:id
// @access  Private
export const getApplicationById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400);
            return next(new Error("Invalid application ID"));
        }

        const application = await Application.findOne({
            _id: id,
            user: req.user._id
        });

        if (!application) {
            res.status(404);
            return next(new Error("Application not found"));
        }

        res.status(200).json({
            success: true,
            application
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update an application belonging to logged-in user
// @route   PUT /api/applications/:id
// @access  Private
export const updateApplication = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400);
            return next(new Error("Invalid application ID"));
        }

        const body = req.body || {};
        const errors = validateApplicationFields(body, { requireCore: false });

        if (errors.length > 0) {
            res.status(400);
            return next(new Error(errors.join(", ")));
        }

        const application = await Application.findOne({
            _id: id,
            user: req.user._id
        });

        if (!application) {
            res.status(404);
            return next(new Error("Application not found"));
        }

        if (body.company !== undefined) application.company = body.company.trim();
        if (body.position !== undefined) application.position = body.position.trim();
        if (body.location !== undefined) application.location = String(body.location).trim();
        if (body.jobType !== undefined) application.jobType = body.jobType;
        if (body.salary !== undefined) application.salary = String(body.salary).trim();
        if (body.jobUrl !== undefined) application.jobUrl = String(body.jobUrl).trim();
        if (body.status !== undefined) application.status = body.status;
        if (body.notes !== undefined) application.notes = String(body.notes).trim();
        if (body.appliedDate !== undefined && body.appliedDate !== "") {
            application.appliedDate = new Date(body.appliedDate);
        }

        const updatedApplication = await application.save();

        res.status(200).json({
            success: true,
            message: "Application updated successfully",
            application: updatedApplication
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete an application belonging to logged-in user
// @route   DELETE /api/applications/:id
// @access  Private
export const deleteApplication = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400);
            return next(new Error("Invalid application ID"));
        }

        const application = await Application.findOneAndDelete({
            _id: id,
            user: req.user._id
        });

        if (!application) {
            res.status(404);
            return next(new Error("Application not found"));
        }

        res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
