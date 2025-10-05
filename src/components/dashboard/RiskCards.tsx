import React from 'react';
import { AlertTriangle, MapPin } from 'lucide-react';

export default function RiskCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
      <h3 className="text-lg font-semibold text-slate-700 mb-4">Today's Risk</h3>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <MapPin size={14} />
          <span>Mexico City, Mexico</span>
        </div>
      </div>

      <div className="text-center">
        <div className="text-6xl font-bold text-brand-warning mb-2">62</div>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-brand-warning rounded-full text-sm font-semibold">
          <AlertTriangle size={16} />
          high
        </div>
      </div>
    </div>
  );
}
