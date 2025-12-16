// routes/leaveRoute.js
import express from "express";
import { getLeaveSummary } from "../controller/userLeaveController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// User-facing endpoint
router.get("/summary", authMiddleware, getLeaveSummary);

export default router;
