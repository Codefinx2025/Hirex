// controllers/userLeaveController.js
import Connected from "../config/db.js";

// controllers/userLeaveController.js
export const getLeaveSummary = async (req, res) => {
  try {
    // ✅ use user id from JWT, not URL
    const userId = req.user.id;   // comes from authMiddleware
    console.log("Requested userId:", userId);

    const db = await Connected;
    const sql = `
      SELECT
        e.id AS employeeId,
        e.firstName,
        e.lastName,
        l.totalAnnualLeave,
        l.annualLeaveTaken,
        l.annualLeaveBF,
        l.annualLeaveBalance,
        l.totalPersonalLeave,
        l.personalLeaveTaken,
        l.personalLeaveBalance,
        l.updatedAt
      FROM employees e
      LEFT JOIN leave_data l ON e.id = l.userId
      WHERE e.id = ?
      LIMIT 1
    `;
    db.query(sql, [userId], (err, rows) => {
      if (err) return res.status(500).json({ message: "DB query error", error: err.message });
      if (!rows || rows.length === 0) return res.status(404).json({ message: "Leave summary not found" });

      const r = rows[0];
      const annualBalance = (r.annualLeaveBalance ?? ((r.totalAnnualLeave ?? 0) + (r.annualLeaveBF ?? 0) - (r.annualLeaveTaken ?? 0)));
      const personalBalance = (r.personalLeaveBalance ?? ((r.totalPersonalLeave ?? 0) - (r.personalLeaveTaken ?? 0)));

      res.json({
        employeeId: r.employeeId,
        firstName: r.firstName,
        lastName: r.lastName,
        totalAnnualLeave: r.totalAnnualLeave ?? 0,
        annualLeaveTaken: r.annualLeaveTaken ?? 0,
        annualLeaveBF: r.annualLeaveBF ?? 0,
        annualLeaveBalance: annualBalance,
        totalPersonalLeave: r.totalPersonalLeave ?? 0,
        personalLeaveTaken: r.personalLeaveTaken ?? 0,
        personalLeaveBalance: personalBalance,
        updatedAt: r.updatedAt
      });
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: String(err) });
  }
};
