import { TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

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
            <TrendingUp className="text-emerald-400" size={32} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">The Wellness Automation Opportunity</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Therapy practices lose 25-30 hours per week to admin work. Clients disengage between sessions. Retreats struggle with manual operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              Manual scheduling, documentation, and follow-ups drain resources. Clients need continuous support but practices lack the tools to provide it efficiently.
            </p>
            <p className="text-2xl font-semibold text-emerald-400">
              AuthenticAI automates the busywork so you can focus on what matters: care and growth.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <AlertTriangle className="text-emerald-400" size={28} />
              Proven Impact
            </h3>
            <ul className="space-y-4">
              {[
                'Save up to $332,453 annually per medium-sized practice',
                'Reduce admin work by 228 hours per week through automation',
                'Boost client retention by 25-40% with continuous engagement'
              ].map((fact, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle className="text-emerald-400 flex-shrink-0 mt-1" size={20} />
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
