import React from 'react';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';

interface LeaveStatsProps {
  totalAnnualUsed: number;
  totalPersonalUsed: number;
  totalAnnualBalance: number;
  totalPersonalBalance: number;
}

export const LeaveStats: React.FC<LeaveStatsProps> = ({
  totalAnnualUsed,
  totalPersonalUsed,
  totalAnnualBalance,
  totalPersonalBalance
}) => {
  const totalUsed = totalAnnualUsed + totalPersonalUsed;
  const totalBalance = totalAnnualBalance + totalPersonalBalance;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm font-medium">Total Leave Used</p>
            <p className="text-3xl font-bold">{totalUsed}</p>
            <p className="text-orange-100 text-sm">days</p>
          </div>
          <TrendingUp className="h-8 w-8 text-orange-100" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">Total Leave Available</p>
            <p className="text-3xl font-bold">{totalBalance}</p>
            <p className="text-green-100 text-sm">days</p>
          </div>
          <TrendingDown className="h-8 w-8 text-green-100" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium">Total Leave Allocation</p>
            <p className="text-3xl font-bold">{totalUsed + totalBalance}</p>
            <p className="text-blue-100 text-sm">days</p>
          </div>
          <Calendar className="h-8 w-8 text-blue-100" />
        </div>
      </div>
    </div>
  );
};