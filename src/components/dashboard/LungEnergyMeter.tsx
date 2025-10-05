import React from 'react';
import { Flame, CheckCircle, Leaf } from 'lucide-react';

export default function LungEnergyMeter() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-2 mb-6">
        <Flame className="text-orange-500" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Lung Energy Meter</h3>
      </div>

      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-4">
          <Flame size={16} />
          2 day streak
        </div>

        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="text-4xl">🌱</div>
          <div className="text-left">
            <div className="text-lg font-semibold text-slate-900">Beginner</div>
            <div className="text-sm text-slate-600">1 points</div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
            <span>Progress to next level</span>
            <span>1/30</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3">
            <div className="bg-gradient-to-r from-brand-purple to-brand-yellow h-3 rounded-full" style={{ width: '3.3%' }}></div>
          </div>
        </div>

        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 mb-4">
          <div className="flex items-center gap-2 text-brand-purple mb-2">
            <CheckCircle size={20} />
            <p className="font-semibold">Checked in for today!</p>
          </div>
          <p className="text-sm text-slate-600">Come back tomorrow to continue your streak</p>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <Leaf size={16} className="text-brand-purple" />
          Next Milestones
        </h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-700">🌱 Beginner (7 days)</span>
            <span className="text-slate-500">6 to go</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-700">🌿 Growing (30 days)</span>
            <span className="text-slate-500">29 to go</span>
          </div>
        </div>
      </div>
    </div>
  );
}
