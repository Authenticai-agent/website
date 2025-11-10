import { Users } from 'lucide-react';

export default function Story() {
  return (
    <section id="story" className="py-24 bg-gradient-to-br from-emerald-50 via-blue-50 to-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Users className="text-brand-purple" size={36} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Our Story
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-12 border border-slate-200">
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-slate-700 leading-relaxed">
            <p>
              Founded by <span className="font-bold text-slate-900">Dr. Jura Virkutyte</span> — a leading environmental health scientist who spent 25+ years studying how invisible pollutants affect our bodies — and <span className="font-bold text-slate-900">Valentina Kuncaitiene</span>, a scaling expert who witnessed firsthand how environmental stress impacts workplace wellness and productivity.
            </p>
            <p>
              Their journey became deeply personal when Dr. Virkutyte's own family struggled with pollution-triggered asthma attacks that spiraled into anxiety and depression. They watched as environmental toxins not only damaged lungs but also fractured mental health, creating a vicious cycle where stress worsened physical symptoms, and poor air quality deepened mental distress. This wasn't just scientific data — it was lived reality.
            </p>
            <p>
              Through their research and personal struggles, they uncovered what traditional medicine missed: environmental stress is a silent mental health crisis. Every polluted day increases anxiety rates. Every asthma attack carries the weight of trauma. Every cognitive fog from poor air quality affects emotional resilience. They realized you cannot treat the body without addressing the mind, and you cannot heal the mind without cleaning the environment.
            </p>
            <p>
              This breakthrough insight transformed their mission. AuthenticAI became the first platform to bridge environmental health science with mental health care, creating a revolutionary approach to healing that connects mind, body, and soul.
            </p>
            <div className="bg-gradient-to-r from-brand-purple/10 to-brand-blue/10 rounded-2xl p-8 my-8 border-l-4 border-brand-purple">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Our Three Pillars of Complete Wellness</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">🏥 Therapy Practice Automation</h4>
                    <p className="text-slate-700">Workflow automation that frees therapists from administrative burden, letting them spend more time healing people instead of paperwork.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">📱 Wellness Intelligence Bridge</h4>
                    <p className="text-slate-700">Personal app that connects therapy progress, environmental insights, and daily wellness habits — the vital link between professional care and everyday life.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">🏔️ Immersive Retreat Experiences</h4>
                    <p className="text-slate-700">Curated retreats that nourish body, mind, and soul in environments optimized for deep healing and transformation.</p>
                  </div>
                </div>
              </div>
            </div>
            <p>
              Together, these three pillars create a seamless wellness journey where every touchpoint works in harmony — from the therapy office to daily life to transformative retreat experiences. This is how we heal the whole person.
            </p>
            <div className="pt-8 text-center">
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                Connecting Mind, Body & Soul — Where Science Meets Complete Wellness.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
