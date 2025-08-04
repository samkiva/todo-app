import React from 'react';
import { CheckCircle, Circle, Clock } from 'lucide-react';

interface TodoStatsProps {
  total: number;
  active: number;
  completed: number;
}

export const TodoStats: React.FC<TodoStatsProps> = ({ total, active, completed }) => {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Circle className="text-blue-600" size={20} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{total}</p>
            <p className="text-sm text-gray-600">Total Tasks</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-50 rounded-lg">
            <Clock className="text-amber-600" size={20} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{active}</p>
            <p className="text-sm text-gray-600">Active Tasks</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-50 rounded-lg">
            <CheckCircle className="text-emerald-600" size={20} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{completed}</p>
            <p className="text-sm text-gray-600">Completed ({completionRate}%)</p>
          </div>
        </div>
      </div>
    </div>
  );
};