import { Employee, LeaveData, AuditLog, LeaveFormData } from '../types/leave';


// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const leaveApi = {

  
  // Get all employees
  // async getEmployees(): Promise<Employee[]> {
  //   await delay(300);
  //   return [...mockEmployees];
  // },

  // // Get leave data for a specific employee
  // async getEmployeeLeave(userId: string): Promise<LeaveData | null> {
  //   await delay(200);
  //   return mockLeaveData[userId] || null;
  // },

  // // Update employee leave data
  // async updateEmployeeLeave(userId: string, formData: LeaveFormData): Promise<LeaveData> {
  //   await delay(500);
    
  //   const currentData = mockLeaveData[userId];
  //   const updatedData: LeaveData = {
  //     ...currentData,
  //     totalAnnualLeave: formData.totalAnnualLeave,
  //     annualLeaveTaken: formData.annualLeaveTaken,
  //     annualLeaveBF: formData.annualLeaveBF,
  //     annualLeaveBalance: formData.totalAnnualLeave - formData.annualLeaveTaken + formData.annualLeaveBF,
  //     totalPersonalLeave: formData.totalPersonalLeave,
  //     personalLeaveTaken: formData.personalLeaveTaken,
  //     personalLeaveBalance: formData.totalPersonalLeave - formData.personalLeaveTaken,
  //     updatedBy: 'admin_user_1', // In real app, this would be the current admin
  //     updatedAt: new Date().toISOString()
  //   };

  //   // Update mock data
  //   mockLeaveData[userId] = updatedData;

  //   // Create audit logs for changes
  //   const auditLogs: AuditLog[] = [];
  //   if (currentData) {
  //     Object.entries(formData).forEach(([key, value]) => {
  //       const oldValue = currentData[key as keyof LeaveData];
  //       if (oldValue !== value) {
  //         auditLogs.push({
  //           id: `audit_${Date.now()}_${Math.random()}`,
  //           userId,
  //           fieldChanged: key,
  //           oldValue: String(oldValue),
  //           newValue: String(value),
  //           changedBy: 'admin_user_1',
  //           changedAt: new Date().toISOString()
  //         });
  //       }
  //     });
  //   }

  //   mockAuditLogs.push(...auditLogs);
    
  //   return updatedData;
  // },

  // Get audit logs for a specific employee
async getAuditLogs(userId: string): Promise<AuditLog[]> {
  try {
    const res = await fetch(`http://localhost:5000/api/admin/leave/${userId}/audit`);
    if (!res.ok) throw new Error(`Failed to fetch audit logs: ${res.statusText}`);
    return await res.json();
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    return [];
  }
}


};