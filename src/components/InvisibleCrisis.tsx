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
            Therapy practices drown in admin work. Clients lose progress between sessions. Wellness seekers lack daily guidance. Retreat organizers battle manual logistics. The wellness journey is broken — until now.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-white mb-1">🏥 Therapy Practices</h4>
                  <p className="text-slate-300">Drowning in paperwork, scheduling nightmares, and compliance burdens instead of healing clients.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-white mb-1">📱 Wellness App Users</h4>
                  <p className="text-slate-300">Losing progress between therapy sessions, lacking daily environmental insights and mindful guidance.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-white mb-1">🏔️ Retreat Organizers</h4>
                  <p className="text-slate-300">Battling manual booking systems, guest communication chaos, and disconnected pre/post-retreat care.</p>
                </div>
              </div>
            </div>
            <p className="text-2xl font-semibold text-emerald-400">
              AuthenticAI connects the entire wellness journey — automating the busywork so everyone can focus on healing and growth.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <AlertTriangle className="text-emerald-400" size={28} />
              Proven Impact
            </h3>
            <ul className="space-y-4">
              {[
                '🏥 Save $332K annually per therapy practice through workflow automation',
                '📱 89% daily app engagement keeps clients connected between sessions',
                '🏔️ 4.8x retreat ROI through seamless pre/post-retreat automation',
                '🔄 25-40% higher retention across entire wellness ecosystem',
                '⚡ 228 hours saved weekly for practices to focus on client care'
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
