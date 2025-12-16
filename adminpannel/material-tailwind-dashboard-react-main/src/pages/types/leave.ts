export interface Employee {
  id: string;
  name: string;
  employee_code: string;
  department: string;
  email: string;
}

export interface LeaveData {
  id: string;
  userId: string;
  totalAnnualLeave: number;
  annualLeaveTaken: number;
  annualLeaveBF: number;
  annualLeaveBalance: number;
  totalPersonalLeave: number;
  personalLeaveTaken: number;
  personalLeaveBalance: number;
  updatedBy: string;
  updatedAt: string;
}

export interface LeaveFormData {
  totalAnnualLeave: number;
  annualLeaveTaken: number;
  annualLeaveBF: number;
  totalPersonalLeave: number;
  personalLeaveTaken: number;
}

export interface AuditLog {
  id: string;
  userId: string;
  fieldChanged: string;
  oldValue: string;
  newValue: string;
  changedBy: string;
  changedAt: string;
}

export interface SearchFilters {
  query: string;
}