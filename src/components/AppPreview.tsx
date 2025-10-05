import React from 'react';
import { Smartphone, Cloud, TrendingUp, Lightbulb } from 'lucide-react';

export default function AppPreview() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Smartphone className="text-blue-600" size={36} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            App Preview
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See your air, understand your risk, and act with confidence - all in one clean dashboard.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-12 border border-slate-200">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                <Cloud className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Personalized Index</h3>
              <p className="text-slate-600">Your breathing conditions at a glance</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-brand-purple to-teal-500 rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Trend Analysis</h3>
              <p className="text-slate-600">Track patterns over time</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                <Lightbulb className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Health Briefings</h3>
              <p className="text-slate-600">Actionable daily insights</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
