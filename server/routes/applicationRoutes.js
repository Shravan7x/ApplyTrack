import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
} from "../controllers/applicationController.js";

const router = express.Router();

router.use(protect);

router.route("/")
    .get(getApplications)
    .post(createApplication);

router.route("/:id")
    .get(getApplicationById)
    .put(updateApplication)
    .delete(deleteApplication);

export default router;
