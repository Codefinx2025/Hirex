import React, { useState, useEffect } from 'react';
import { History, ChevronDown, ChevronUp } from 'lucide-react';
import { leaveApi } from '../services/leaveApi';
import { formatDate } from '../utils/leaveCalculations';

export const AuditLog = ({ employee }) => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const loadAuditLogs = async () => {
      setIsLoading(true);
      try {
        const logs = await leaveApi.getAuditLogs(employee.id);
        setAuditLogs(logs);
      } catch (error) {
        console.error('Failed to load audit logs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isExpanded) {
      loadAuditLogs();
    }
  }, [employee.id, isExpanded]);

  const formatFieldName = (field) => {
    return field
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <History className="h-5 w-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-800">Change History</h3>
          {auditLogs.length > 0 && (
            <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs font-medium">
              {auditLogs.length} changes
            </span>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-slate-400" />
        ) : (
          <ChevronDown className="h-5 w-5 text-slate-400" />
        )}
      </button>

      {isExpanded && (
        <div className="px-6 pb-4 border-t border-slate-200">
          {isLoading ? (
            <div className="py-8 text-center text-slate-500">Loading change history...</div>
          ) : auditLogs.length === 0 ? (
            <div className="py-8 text-center text-slate-500">No changes recorded for this employee</div>
          ) : (
            <div className="space-y-3 mt-4">
              {auditLogs.map((log) => (
                <div key={log.id} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-slate-800 mb-1">
                        {formatFieldName(log.fieldChanged)}
                      </div>
                      <div className="text-sm text-slate-600">
                        <span className="text-red-600">{log.oldValue}</span>
                        <span className="mx-2">→</span>
                        <span className="text-green-600">{log.newValue}</span>
                      </div>
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <div>{formatDate(log.changedAt)}</div>
                      <div>by {log.changedBy}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
