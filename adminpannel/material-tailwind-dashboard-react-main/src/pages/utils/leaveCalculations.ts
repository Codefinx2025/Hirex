import { LeaveFormData } from '../types/leave';

export const calculateAnnualBalance = (data: LeaveFormData): number => {
  return (data.totalAnnualLeave + data.annualLeaveBF) - data.annualLeaveTaken;
};


export const calculatePersonalBalance = (data: LeaveFormData): number => {
  return data.totalPersonalLeave - data.personalLeaveTaken;
};

export const validateLeaveData = (data: LeaveFormData): string[] => {
  const errors: string[] = [];

  if (data.annualLeaveTaken < 0) {
    errors.push('Annual leave taken cannot be negative');
  }

  if (data.personalLeaveTaken < 0) {
    errors.push('Personal leave taken cannot be negative');
  }

  if (data.totalAnnualLeave < 0) {
    errors.push('Total annual leave cannot be negative');
  }

  if (data.totalPersonalLeave < 0) {
    errors.push('Total personal leave cannot be negative');
  }

  if (data.annualLeaveBF < 0) {
    errors.push('Annual leave B/F cannot be negative');
  }

  const annualBalance = calculateAnnualBalance(data);
  if (annualBalance < 0) {
    errors.push('Annual leave balance cannot be negative');
  }

  const personalBalance = calculatePersonalBalance(data);
  if (personalBalance < 0) {
    errors.push('Personal leave balance cannot be negative');
  }

  return errors;
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};