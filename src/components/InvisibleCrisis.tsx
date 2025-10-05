import React from 'react';
import { CloudOff, AlertTriangle, Wind } from 'lucide-react';

export default function InvisibleCrisis() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(16,185,129,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <CloudOff className="text-amber-400" size={32} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">The Invisible Crisis</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Every day, we breathe 20,000 times - yet most of us have no idea what's in the air around us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              Indoor pollutants, wildfire smoke, ozone spikes, and allergens silently affect our lungs, focus, and long-term health.
            </p>
            <p className="text-2xl font-semibold text-brand-yellow">
              Authenticai makes the invisible visible - and gives you the knowledge to act.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <AlertTriangle className="text-amber-400" size={28} />
              Did you know?
            </h3>
            <ul className="space-y-4">
              {[
                'Indoor air can be up to 5x more polluted than outdoor air.',
                'Over 1.6 million ER visits per year are linked to asthma attacks.',
                '9 out of 10 people breathe unsafe air every single day.'
              ].map((fact, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-300">
                  <Wind className="text-brand-yellow flex-shrink-0 mt-1" size={20} />
                  <span className="text-lg">{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
