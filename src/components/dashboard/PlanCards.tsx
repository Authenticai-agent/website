import React from 'react';
import { Sparkles } from 'lucide-react';

export default function PlanCard() {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg p-6 text-white hover:shadow-xl transition-shadow">
      <h3 className="text-lg font-semibold mb-4">Plan</h3>

      <div className="text-center mb-6">
        <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-4">
          free
        </div>
        <p className="text-slate-300 text-sm">Premium features coming soon</p>
      </div>

      <button className="w-full px-6 py-3 bg-gradient-to-r from-brand-purple to-brand-yellow text-white rounded-full font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
        <Sparkles size={16} />
        Upgrade (Coming Soon)
      </button>
    </div>
  );
}
