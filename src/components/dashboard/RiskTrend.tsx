import React from 'react';
import { TrendingDown } from 'lucide-react';

export default function RiskTrend() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6 hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-bold text-slate-900 mb-6">3-Day Breathing Risk Trend</h3>

      <div className="flex items-center justify-around mb-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-slate-400 mb-2">91</div>
          <div className="text-sm text-slate-600">2 days ago</div>
        </div>

        <div className="text-center">
          <div className="text-4xl font-bold text-slate-500 mb-2">61.7</div>
          <div className="text-sm text-slate-600">Yesterday</div>
        </div>

        <div className="text-center">
          <div className="text-5xl font-bold text-brand-purple mb-2">62</div>
          <div className="text-sm text-slate-600 font-semibold">Today</div>
        </div>
      </div>

      <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
        <div className="flex items-center gap-2 text-brand-purple">
          <TrendingDown size={20} />
          <p className="font-semibold">Your breathing risk is improving! Keep up the good habits.</p>
        </div>
      </div>
    </div>
  );
}
