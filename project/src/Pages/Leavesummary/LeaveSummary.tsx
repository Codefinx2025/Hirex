// // pages/LeaveSummary.tsx
'use client';

import React, { useState, useEffect } from "react";
import { LeaveSummaryHeader } from "../../Component/LeaveSummary/LeaveSummaryHeader";
import { LeaveCard } from "../../Component/LeaveSummary/LeaveCard";
import { LeaveStats } from "../../Component/LeaveSummary/LeaveStats";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { LeaveSummary as LeaveSummaryType } from "../types/leave";

const LeaveSummary: React.FC = () => {
  const [leaveSummary, setLeaveSummary] = useState<LeaveSummaryType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate(); 

useEffect(() => {
  const loadLeaveSummary = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("employeeToken");
      if (!token) throw new Error("Not authenticated");

      const res = await fetch("http://localhost:5000/api/leave/summary", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,   // ✅ no parsing, no stripping
        },
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody?.message || `Failed: ${res.status}`);
      }

      const data = await res.json();
      setLeaveSummary({
        employeeId: data.employeeId,
        employeeName: `${data.firstName} ${data.lastName}`,
        totalAnnualLeave: data.totalAnnualLeave,
        annualLeaveTaken: data.annualLeaveTaken,
        annualLeaveBF: data.annualLeaveBF,
        annualLeaveBalance: data.annualLeaveBalance,
        totalPersonalLeave: data.totalPersonalLeave,
        personalLeaveTaken: data.personalLeaveTaken,
        personalLeaveBalance: data.personalLeaveBalance,
        lastUpdated: data.updatedAt,
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  loadLeaveSummary();
}, []);



  if (loading) {
    return(
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-gray-600 font-medium">Loading leave summary...</span>
        </div>
      </div>
    );
  }

  if (error || !leaveSummary) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error || "Failed to load leave summary"}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* ✅ Back Button at Top */}
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => navigate("/profileupdate")}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ArrowLeft className="text-gray-700" size={24} />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Leave Summary</h1>
        </div>
  
          <LeaveSummaryHeader
            employeeName={leaveSummary.employeeName}
            lastUpdated={leaveSummary.lastUpdated}
          />
          <LeaveStats
            totalAnnualUsed={leaveSummary.annualLeaveTaken}
            totalPersonalUsed={leaveSummary.personalLeaveTaken}
            totalAnnualBalance={leaveSummary.annualLeaveBalance}
            totalPersonalBalance={leaveSummary.personalLeaveBalance}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <LeaveCard
              title="Annual Leave"
              type="annual"
              total={leaveSummary.totalAnnualLeave}
              taken={leaveSummary.annualLeaveTaken}
              balance={leaveSummary.annualLeaveBalance}
              broughtForward={leaveSummary.annualLeaveBF}
            />
            <LeaveCard
              title="Personal Leave"
              type="personal"
              total={leaveSummary.totalPersonalLeave}
              taken={leaveSummary.personalLeaveTaken}
              balance={leaveSummary.personalLeaveBalance}
            />
          </div>


        {/* Important Notes */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
          <h4 className="text-lg font-semibold text-blue-800 mb-2">
            Important Notes
          </h4>
          <ul className="text-blue-700 space-y-2 text-sm">
            <li>• Annual leave brought forward must be used before the end of this calendar year</li>
            <li>• Personal leave cannot be carried forward to the next year</li>
            <li>• For leave requests, please contact HR or use the leave request system</li>
            <li>• Data is updated daily at 12:00 AM</li>
          </ul>
        </div>
      </div>  
    </div>
  );
};

export default LeaveSummary;



