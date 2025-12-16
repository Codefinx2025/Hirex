export interface LeaveSummary {
  // Annual Leave
  totalAnnualLeave: number;
  annualLeaveTaken: number;
  annualLeaveBalance: number;
  annualLeaveBF: number; // Brought Forward from last year
  
  // Personal Leave
  totalPersonalLeave: number;
  personalLeaveTaken: number;
  personalLeaveBalance: number;
  
  // Metadata
  lastUpdated: string;
  employeeId: string;
  employeeName: string;
}