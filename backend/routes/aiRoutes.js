import express from "express";
import { summarizeTask } from "../controller/aiController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import aiLimiter from "../middleware/rateLimiter.js";

const router = express.Router();

router.post(
    "/summarize",
    authMiddleware,
    roleMiddleware("admin", "member"),
    aiLimiter,
    summarizeTask
);

export default router;