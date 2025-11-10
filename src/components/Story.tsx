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
              After witnessing the personal impact of asthma and pollution-related illnesses, our founders created AuthenticAI to transform science into everyday empowerment. But they discovered a deeper truth: environmental stress and mental health are intrinsically linked. Poor air quality triggers anxiety, depression, and cognitive decline — while mental stress amplifies physical symptoms.
            </p>
            <p>
              This revelation birthed our mission: to create the first Connected Wellness Ecosystem that addresses the mind-body connection holistically. By bridging therapy practices, environmental wellness intelligence, and immersive retreat experiences, we provide continuous care that treats the whole person — not just isolated symptoms. Because true healing happens when mental, physical, and environmental wellness work together seamlessly.
            </p>
            <div className="pt-8 text-center">
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                From environmental stress to mental clarity — healing the whole person.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
