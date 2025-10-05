import React from 'react';
import { Wifi, Brain, UserCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Wifi,
      title: 'Sense the Air',
      description: 'We collect environmental data from trusted global APIs and nearby sensors - including PM2.5, ozone, CO2, VOCs, pollen, fire smoke, and even solar activity.'
    },
    {
      icon: Brain,
      title: 'Analyze with AI',
      description: 'Our medical-grade algorithms model your local exposure risk and predict tomorrow\'s breathing conditions.'
    },
    {
      icon: UserCheck,
      title: 'Personalize Your Guidance',
      description: 'You receive a daily AI briefing that translates complex air science into simple health actions you can actually use.'
    }
  ];

  return (
    <section id="how" className="py-24 bg-gradient-to-br from-white via-emerald-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Brain className="text-blue-600" size={32} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            How Authenticai Works
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Authenticai combines science, data, and AI to transform environmental chaos into clear health guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-200"
              >
                <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-brand-purple to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {index + 1}
                </div>
                <div className="mt-4 mb-4">
                  <Icon className="text-brand-purple" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
            Your air becomes your ally.
          </p>
        </div>
      </div>
    </section>
  );
}
