import React from 'react';
import { Calendar, TrendingUp, AlertCircle, RotateCcw } from 'lucide-react';

interface LeaveCardProps {
  title: string;
  type: 'annual' | 'personal';
  total: number;
  taken: number;
  balance: number;
  broughtForward?: number;
}

export const LeaveCard: React.FC<LeaveCardProps> = ({
  title,
  type,
  total,
  taken,
  balance,
  broughtForward = 0
}) => {
  const usagePercentage = total > 0 ? (taken / total) * 100 : 0;
  const balancePercentage = total > 0 ? (balance / total) * 100 : 0;
  
  const getStatusColor = (percentage: number) => {
    if (percentage >= 80) return 'text-red-600';
    if (percentage >= 60) return 'text-orange-500';
    return 'text-green-600';
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-red-500';
    if (percentage >= 60) return 'bg-orange-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Card Header */}
      <div className={`p-6 bg-gradient-to-r ${
        type === 'annual' ? 'from-blue-500 to-blue-600' : 'from-purple-500 to-purple-600'
      }`}>
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white bg-opacity-20 rounded-lg">
            <Calendar className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-800">{total}</div>
            <div className="text-sm text-gray-600">Total Allocated</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{balance}</div>
            <div className="text-sm text-gray-600">Available</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Leave Usage</span>
            <span>{usagePercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(usagePercentage)}`}
              style={{ width: `${Math.min(usagePercentage, 100)}%` }}
            />
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-5 w-5 text-orange-500" />
              <span className="font-medium text-gray-700">Leave Taken</span>
            </div>
            <span className="text-lg font-bold text-orange-600">{taken} days</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <AlertCircle className="h-5 w-5 text-green-500" />
              <span className="font-medium text-gray-700">Balance Available</span>
            </div>
            <span className={`text-lg font-bold ${getStatusColor(100 - balancePercentage)}`}>
              {balance} days
            </span>
          </div>

          {/* Annual Leave - Show Brought Forward */}
          {type === 'annual' && broughtForward > 0 && (
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <RotateCcw className="h-5 w-5 text-blue-500" />
                <span className="font-medium text-gray-700">Brought Forward</span>
              </div>
              <span className="text-lg font-bold text-blue-600">{broughtForward} days</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};