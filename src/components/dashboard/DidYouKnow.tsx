import React from 'react';
import { Lightbulb, Droplets, Info } from 'lucide-react';

export default function DidYouKnow() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-lg p-6 text-white hover:shadow-xl transition-shadow">
        <div className="flex items-center gap-2 mb-4">
          <Info size={24} />
          <h3 className="text-xl font-bold">Did You Know?</h3>
        </div>
        <p className="leading-relaxed">
          PM2.5 particles are 30x smaller than a human hair and can penetrate deep into your lungs.
        </p>
      </div>

      <div className="bg-gradient-to-br from-teal-600 to-emerald-600 rounded-2xl shadow-lg p-6 text-white hover:shadow-xl transition-shadow">
        <div className="flex items-center gap-2 mb-4">
          <Droplets size={24} />
          <h3 className="text-xl font-bold">Indoor Wellness Tip</h3>
        </div>
        <div className="mb-3 text-4xl">🚿</div>
        <p className="leading-relaxed mb-2">
          Run bathroom fan for 20 minutes after showering to prevent mold growth.
        </p>
        <div className="flex items-center gap-2 text-sm text-teal-100">
          <Lightbulb size={14} />
          <span>New tip daily</span>
        </div>
      </div>
    </div>
  );
}
