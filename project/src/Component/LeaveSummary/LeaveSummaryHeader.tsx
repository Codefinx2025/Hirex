import React from 'react';
import { Clock, User } from 'lucide-react';

interface LeaveSummaryHeaderProps {
  employeeName: string;
  lastUpdated: string;
}

export const LeaveSummaryHeader: React.FC<LeaveSummaryHeaderProps> = ({
  employeeName,
  lastUpdated
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Leave Summary</h1>
          <div className="flex items-center space-x-2 text-gray-600">
            <User className="h-5 w-5" />
            <span className="font-medium">{employeeName}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Clock className="h-4 w-4" />
          <span>Last updated: {new Date(lastUpdated).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </div>
      </div>
    </div>
  );
};