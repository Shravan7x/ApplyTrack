import "dotenv/config";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Application from "./models/Application.js";

const DEMO_USER = {
    name: "Demo User",
    email: "demo@applytrack.com",
    password: "Demo@1234"
};

export const SAMPLE_APPLICATIONS = [
    {
        company: "Frigga Cloud",
        position: "Software Developer Intern",
        location: "Remote",
        jobType: "Internship",
        salary: "Competitive",
        jobUrl: "https://friggacloud.com/careers",
        status: "Interview",
        appliedDate: new Date("2026-12-16"),
        notes: "MERN stack technical assessment in progress."
    },
    {
        company: "Google",
        position: "Software Engineer Intern",
        location: "Bengaluru",
        jobType: "Internship",
        salary: "₹85,000/month",
        jobUrl: "https://careers.google.com",
        status: "Interview",
        appliedDate: new Date("2026-12-14"),
        notes: "Completed DSA round; system basics round scheduled next."
    },
    {
        company: "Microsoft",
        position: "Associate Software Engineer",
        location: "Hyderabad",
        jobType: "Full-time",
        salary: "₹16 LPA",
        jobUrl: "https://careers.microsoft.com",
        status: "Shortlisted",
        appliedDate: new Date("2026-12-12"),
        notes: "Resume shortlisted after online coding assessment."
    },
    {
        company: "Postman",
        position: "API Engineering Intern",
        location: "Bengaluru",
        jobType: "Internship",
        salary: "₹60,000/month",
        jobUrl: "https://www.postman.com/company/careers",
        status: "Shortlisted",
        appliedDate: new Date("2026-12-10"),
        notes: "Recruiter reached out for initial screening call."
    },
    {
        company: "Stripe",
        position: "Frontend Developer Intern",
        location: "Remote",
        jobType: "Remote",
        salary: "₹75,000/month",
        jobUrl: "https://stripe.com/jobs",
        status: "Applied",
        appliedDate: new Date("2026-12-08"),
        notes: "Submitted application with React portfolio links."
    },
    {
        company: "Atlassian",
        position: "Junior Full Stack Engineer",
        location: "Bengaluru",
        jobType: "Full-time",
        salary: "₹18 LPA",
        jobUrl: "https://www.atlassian.com/company/careers",
        status: "Applied",
        appliedDate: new Date("2026-12-05"),
        notes: "Applied via university referral."
    },
    {
        company: "Razorpay",
        position: "Backend Developer",
        location: "Bengaluru",
        jobType: "Full-time",
        salary: "₹14 LPA",
        jobUrl: "https://razorpay.com/jobs",
        status: "Selected",
        appliedDate: new Date("2026-11-28"),
        notes: "Cleared final engineering manager round; offer received."
    },
    {
        company: "Swiggy",
        position: "React Developer",
        location: "Bengaluru",
        jobType: "Full-time",
        salary: "₹12 LPA",
        jobUrl: "https://careers.swiggy.com",
        status: "Rejected",
        appliedDate: new Date("2026-11-20"),
        notes: "Did not advance after machine-coding round; review state management."
    }
];

export const seedSampleApplications = async (userId) => {
    const applicationsWithUser = SAMPLE_APPLICATIONS.map((app) => ({
        ...app,
        user: userId
    }));

    return Application.insertMany(applicationsWithUser);
};

const seedDatabase = async () => {
    try {
        await connectDB();

        // Remove previous demo user & their applications so re-seeding is idempotent
        const existingDemoUser = await User.findOne({ email: DEMO_USER.email });
        if (existingDemoUser) {
            await Application.deleteMany({ user: existingDemoUser._id });
            await User.deleteOne({ _id: existingDemoUser._id });
        }

        const createdUser = await User.create(DEMO_USER);
        const inserted = await seedSampleApplications(createdUser._id);

        console.log(`Seeded demo user: ${DEMO_USER.email} (password: ${DEMO_USER.password})`);
        console.log(`Seeded ${inserted.length} sample applications.`);
    } catch (error) {
        console.error("Database seed failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
    seedDatabase();
}
