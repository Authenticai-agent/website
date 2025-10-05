import React from 'react';
import { Heart, MessageCircle, Smile } from 'lucide-react';

export default function MoodTracker() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-2 mb-6">
        <Heart className="text-rose-500" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Good Day Challenge</h3>
      </div>

      <div className="text-center mb-6">
        <div className="text-6xl mb-4">😃</div>
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 mb-4">
          <div className="flex items-center justify-center gap-2 text-blue-700 mb-1">
            <MessageCircle size={18} />
            <p className="font-semibold">Thanks for sharing!</p>
          </div>
          <p className="text-sm text-slate-600">You felt great! today</p>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <Smile size={16} className="text-blue-600" />
          Your 7-Day Pattern
        </h4>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-emerald-50 rounded-lg">
            <div className="text-2xl mb-1">😃</div>
            <div className="text-xs text-slate-600 font-medium">Great days</div>
            <div className="text-lg font-bold text-brand-purple">1</div>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl mb-1">😊</div>
            <div className="text-xs text-slate-600 font-medium">Good days</div>
            <div className="text-lg font-bold text-blue-600">1</div>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded-lg">
            <div className="text-2xl mb-1">😐</div>
            <div className="text-xs text-slate-600 font-medium">Okay days</div>
            <div className="text-lg font-bold text-slate-400">0</div>
          </div>
        </div>
      </div>
    </div>
  );
}
