import Connected from "../config/db.js";

// ======================= GET ALL =======================
export const getAllLeaveData = async (req, res) => {
  try {
    const db = await Connected;
    const { query } = req.query;

    let sql = `
      SELECT
        e.id           AS employeeId,
        e.firstName,
        e.lastName,
        e.email,
        e.jobrole,
        l.id           AS leaveId,
        l.totalAnnualLeave,
        l.annualLeaveTaken,
        l.annualLeaveBF,
        l.annualLeaveBalance,
        l.totalPersonalLeave,
        l.personalLeaveTaken,
        l.personalLeaveBalance,
        l.updatedBy,
        l.updatedAt
      FROM employees e
      LEFT JOIN leave_data l ON e.id = l.userId
    `;

    const params = [];
    if (query) {
      sql += ` WHERE e.firstName LIKE ? OR e.lastName LIKE ? OR e.id LIKE ?`;
      params.push(`%${query}%`, `%${query}%`, `%${query}%`);
    }

    db.query(sql, params, (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ======================= GET BY ID =======================
export const getLeaveById = async (req, res) => {
  try {
    const db = await Connected;
    const id = req.params.id;

    const sql = `
      SELECT
        e.id           AS employeeId,
        e.firstName,
        e.lastName,
        e.email,
        e.jobrole,
        l.id           AS leaveId,
        l.totalAnnualLeave,
        l.annualLeaveTaken,
        l.annualLeaveBF,
        l.annualLeaveBalance,
        l.totalPersonalLeave,
        l.personalLeaveTaken,
        l.personalLeaveBalance,
        l.updatedBy,
        l.updatedAt
      FROM employees e
      LEFT JOIN leave_data l ON e.id = l.userId
      WHERE e.id = ?
    `;

    db.query(sql, [id], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!rows.length) return res.status(404).json({ error: "Employee not found" });
      res.json(rows[0]);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ======================= UPDATE =======================
// Backend: updateLeaveData.js


export const updateLeaveData = async (req, res) => {
  try {
    const db = await Connected;
    const userId = req.params.id;
    const updates = req.body;
    const updatedBy = req.admin?.id || "system";

    // Get existing leave record
    db.query("SELECT * FROM leave_data WHERE userId = ?", [userId], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });

      const existing = rows[0];

      // Calculate balances
      const totalAnnualLeave = updates.totalAnnualLeave ?? existing?.totalAnnualLeave ?? 0;
      const annualLeaveTaken = updates.annualLeaveTaken ?? existing?.annualLeaveTaken ?? 0;
      const annualLeaveBF = updates.annualLeaveBF ?? existing?.annualLeaveBF ?? 0;

      const totalPersonalLeave = updates.totalPersonalLeave ?? existing?.totalPersonalLeave ?? 0;
      const personalLeaveTaken = updates.personalLeaveTaken ?? existing?.personalLeaveTaken ?? 0;

      const annualLeaveBalance = Math.max(0, totalAnnualLeave + annualLeaveBF - annualLeaveTaken);
      const personalLeaveBalance = Math.max(0, totalPersonalLeave - personalLeaveTaken);

      const fullUpdates = {
        ...updates,
        annualLeaveBalance,
        personalLeaveBalance,
        updatedBy
      };

      if (!existing) {
        // Insert new record
        db.query(
          "INSERT INTO leave_data SET ?",
          { ...fullUpdates, userId },
          (err2) => {
            if (err2) return res.status(500).json({ error: err2.message });
            // Return the inserted row
            db.query("SELECT * FROM leave_data WHERE userId = ?", [userId], (err3, rows2) => {
              if (err3) return res.status(500).json({ error: err3.message });
              res.json({ message: "Leave data created", leaveData: rows2[0] });
            });
          }
        );
      } else {
        // Insert audit logs for changed fields
        Object.keys(fullUpdates).forEach((field) => {
          const oldVal = existing[field] !== null ? String(existing[field]) : null;
          const newVal = fullUpdates[field] !== null ? String(fullUpdates[field]) : null;
          if (oldVal !== newVal) {
            db.query(
              "INSERT INTO audit_logs (userId, fieldChanged, oldValue, newValue, changedBy) VALUES (?, ?, ?, ?, ?)",
              [userId, field, oldVal, newVal, updatedBy],
              (err4) => {
                if (err4) console.error("Audit insert failed:", err4.message);
              }
            );
          }
        });

        // Update existing record
        db.query(
          "UPDATE leave_data SET ? WHERE userId = ?",
          [fullUpdates, userId],
          (err5) => {
            if (err5) return res.status(500).json({ error: err5.message });
            // Return the updated row
            db.query("SELECT * FROM leave_data WHERE userId = ?", [userId], (err6, rows3) => {
              if (err6) return res.status(500).json({ error: err6.message });
              res.json({ message: "Leave data updated", leaveData: rows3[0] });
            });
          }
        );
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ======================= AUDIT LOGS =======================
// GET audit logs
export const getAuditLogs = async (req, res) => {
  try {
    const db = await Connected;
    const userId = req.params.id;

    const sql = `
      SELECT id, userId, fieldChanged, oldValue, newValue, changedBy, changedAt
      FROM audit_logs
      WHERE userId = ?
      ORDER BY changedAt DESC
    `;

    db.query(sql, [userId], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
