import express from "express";
import { getAllLeaveData, updateLeaveData,getLeaveById,getAuditLogs} from "../controller/adminLeaveController.js";

const router = express.Router();

// Fetch all employees with leave data
router.get("/", getAllLeaveData);

// Update leave data by DB id
router.put("/:id", updateLeaveData);


// fetch leave by DB id
router.get("/:id", getLeaveById); 

router.get("/:id/audit", getAuditLogs);

export default router;
