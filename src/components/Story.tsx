import React from 'react';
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
              Founded by <span className="font-bold text-slate-900">Dr. Jura Virkutyte</span> and <span className="font-bold text-slate-900">Valentina Kuncaitiene</span>, AuthenticAI was born from lived experience and decades of research in air quality and environmental health.
            </p>
            <p>
              After witnessing the personal impact of asthma and pollution-related illnesses, our founders created AuthenticAI to transform science into everyday empowerment. But they saw that true wellness needed more than just air quality monitoring — it needed a connected ecosystem that could support every aspect of the healing journey.
            </p>
            <p>
              This insight led to the evolution of AuthenticAI: from environmental intelligence to a comprehensive Connected Wellness Ecosystem that bridges therapy practices, personal wellness, and immersive retreats. Because real healing happens when every touchpoint works together seamlessly.
            </p>
            <div className="pt-8 text-center">
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                From invisible air to connected wellness — transforming every journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
