import React, { useState, useEffect } from 'react';
import { Save, RotateCcw, FileText, Calendar, User } from 'lucide-react';
import { calculateAnnualBalance, calculatePersonalBalance, validateLeaveData, formatDate } from '../utils/leaveCalculations';

export const LeaveForm = ({
  employee,
  leaveData,
  onSave,
  isLoading,
  isSaving
}) => {
  const [formData, setFormData] = useState({
    totalAnnualLeave: 0,
    annualLeaveTaken: 0,
    annualLeaveBF: 0,
    totalPersonalLeave: 0,
    personalLeaveTaken: 0
  });

  const [originalData, setOriginalData] = useState(null);
  const [errors, setErrors] = useState([]);
  const [hasChanges, setHasChanges] = useState(false);

  // Initialize form data
  useEffect(() => {
    const defaultData = {
      totalAnnualLeave: 25,
      annualLeaveTaken: 0,
      annualLeaveBF: 0,
      totalPersonalLeave: 12,
      personalLeaveTaken: 0
    };

    if (leaveData) {
      const newFormData = {
        totalAnnualLeave: leaveData.totalAnnualLeave ?? defaultData.totalAnnualLeave,
        annualLeaveTaken: leaveData.annualLeaveTaken ?? defaultData.annualLeaveTaken,
        annualLeaveBF: leaveData.annualLeaveBF ?? defaultData.annualLeaveBF,
        totalPersonalLeave: leaveData.totalPersonalLeave ?? defaultData.totalPersonalLeave,
        personalLeaveTaken: leaveData.personalLeaveTaken ?? defaultData.personalLeaveTaken
      };
      setFormData(newFormData);
      setOriginalData(newFormData);
    } else {
      setFormData(defaultData);
      setOriginalData(defaultData);
    }
    setHasChanges(false);
  }, [leaveData]);

  // Track changes
  useEffect(() => {
    if (originalData) {
      const hasChanged = Object.keys(formData).some(
        key => formData[key] !== originalData[key]
      );
      setHasChanges(hasChanged);
    }
  }, [formData, originalData]);

  // Validation
  useEffect(() => {
    const validationErrors = validateLeaveData(formData);
    setErrors(validationErrors);
  }, [formData]);

  // Handle input with max limit
  const handleInputChange = (field, value) => {
    if (field === 'annualLeaveTaken') {
      value = Math.min(value, formData.totalAnnualLeave + formData.annualLeaveBF);
    }
    if (field === 'personalLeaveTaken') {
      value = Math.min(value, formData.totalPersonalLeave);
    }
    if (value < 0) value = 0;
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    const validationErrors = validateLeaveData(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await onSave(formData);
      setErrors([]);
    } catch (error) {
      setErrors(['Failed to save changes. Please try again.']);
    }
  };

  const handleReset = () => {
    if (originalData) {
      setFormData(originalData);
      setErrors([]);
    }
  };

  // Prevent negative balance display
  const annualBalance = Math.max(0, calculateAnnualBalance(formData));
  const personalBalance = Math.max(0, calculatePersonalBalance(formData));

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-slate-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i}>
                <div className="h-4 bg-slate-200 rounded w-1/4 mb-2"></div>
                <div className="h-10 bg-slate-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="h-5 w-5 text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-800">Leave Management</h2>
      </div>

      {/* Employee Info */}
      <div className="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
        <div className="flex items-center gap-2 mb-2">
          <User className="h-4 w-4 text-slate-600" />
          <span className="font-medium text-slate-800">{employee.name}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-slate-600">
          <span>ID: {employee.id}</span>
          <span>Department: {employee.department}</span>
          <span>Email: {employee.email}</span>
        </div>
        {leaveData && (
          <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-500">
            Last updated: {formatDate(leaveData.updatedAt)} by {leaveData.updatedBy}
          </div>
        )}
      </div>

      {/* Error Messages */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-red-800 mb-2">Please fix the following errors:</h4>
          <ul className="list-disc list-inside space-y-1">
            {errors.map((error, index) => (
              <li key={index} className="text-sm text-red-700">{error}</li>
            ))}
          </ul>
        </div>
      )}

      <form className="space-y-8">
        {/* Annual Leave Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="h-4 w-4 text-blue-600" />
            <h3 className="text-md font-semibold text-slate-800">Annual Leave</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Total Annual Leave
              </label>
              <input
                type="number"
                value={formData.totalAnnualLeave}
                onChange={(e) => handleInputChange('totalAnnualLeave', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Leave Taken
              </label>
              <input
                type="number"
                value={formData.annualLeaveTaken}
                onChange={(e) => handleInputChange('annualLeaveTaken', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Carried Forward (B/F)
              </label>
              <input
                type="number"
                value={formData.annualLeaveBF}
                onChange={(e) => handleInputChange('annualLeaveBF', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Balance
              </label>
              <div className={`w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md font-medium ${annualBalance <= 0 ? 'text-red-600' : 'text-green-600'}`}>
                {annualBalance} days
              </div>
            </div>
          </div>
        </div>

        {/* Personal Leave Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="h-4 w-4 text-green-600" />
            <h3 className="text-md font-semibold text-slate-800">Personal Leave</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Total Personal Leave
              </label>
              <input
                type="number"
                value={formData.totalPersonalLeave}
                onChange={(e) => handleInputChange('totalPersonalLeave', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Leave Taken
              </label>
              <input
                type="number"
                value={formData.personalLeaveTaken}
                onChange={(e) => handleInputChange('personalLeaveTaken', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Balance
              </label>
              <div className={`w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md font-medium ${personalBalance <= 0 ? 'text-red-600' : 'text-green-600'}`}>
                {personalBalance} days
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-6 border-t border-slate-200">
          <button
            type="button"
            onClick={handleSave}
            disabled={!hasChanges || errors.length > 0 || isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Save className="h-4 w-4" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={!hasChanges || isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-700 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        {hasChanges && (
          <div className="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
            You have unsaved changes. Please save or reset before switching to another employee.
          </div>
        )}
      </form>
    </div>
  );
};
