import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        position: {
            type: String,
            required: [true, "Job position is required"],
            trim: true
        },

        location: {
            type: String,
            trim: true,
            default: ""
        },

        jobType: {
            type: String,
            enum: [
                "Full-time",
                "Part-time",
                "Internship",
                "Contract",
                "Remote"
            ],
            default: "Full-time"
        },

        salary: {
            type: String,
            default: ""
        },

        jobUrl: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Shortlisted",
                "Interview",
                "Selected",
                "Rejected"
            ],
            default: "Applied"
        },

        appliedDate: {
            type: Date,
            default: Date.now
        },

        notes: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Application = mongoose.model(
    "Application",
    applicationSchema
);

export default Application;
