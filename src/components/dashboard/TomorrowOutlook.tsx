import React from 'react';
import { Calendar, Wind, Cloud, Droplets, Sparkles } from 'lucide-react';

export default function TomorrowOutlook() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="text-blue-600" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Tomorrow's Outlook</h3>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
            <Wind className="text-white" size={28} />
          </div>
          <h4 className="font-semibold text-slate-900 mb-1">Air Quality Index</h4>
          <div className="text-sm text-slate-600 mb-2">Today: 100</div>
          <div className="text-3xl font-bold text-brand-purple">32</div>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
            <Cloud className="text-white" size={28} />
          </div>
          <h4 className="font-semibold text-slate-900 mb-1">PM2.5 Particles</h4>
          <div className="text-sm text-slate-600 mb-2">Today: 7.5 μg/m³</div>
          <div className="text-3xl font-bold text-brand-purple">7.7</div>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
            <Droplets className="text-white" size={28} />
          </div>
          <h4 className="font-semibold text-slate-900 mb-1">Ozone Level</h4>
          <div className="text-sm text-slate-600 mb-2">Today: 61.31 ppb</div>
          <div className="text-3xl font-bold text-brand-purple">60</div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
        <div className="flex items-center gap-2 text-brand-purple">
          <Sparkles size={20} />
          <p className="font-semibold">Good news! Air quality improving tomorrow.</p>
        </div>
      </div>
    </div>
  );
}
