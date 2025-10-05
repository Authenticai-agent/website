import React from 'react';
import { Shield, Lock, Eye, Award } from 'lucide-react';

export default function Privacy() {
  const features = [
    { icon: Lock, text: '100% encrypted' },
    { icon: Eye, text: 'No ads or tracking' },
    { icon: Shield, text: 'Transparent AI use' },
    { icon: Award, text: 'Research-driven privacy' }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Shield className="text-brand-yellow" size={36} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Privacy & Ethics
          </h2>
          <p className="text-2xl text-slate-300 max-w-3xl mx-auto mb-4">
            Your health data belongs to you.
          </p>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Authenticai adheres to the highest security standards.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-slate-800 transition-all hover:-translate-y-1 border border-slate-700"
              >
                <Icon className="mx-auto mb-3 text-brand-yellow" size={32} />
                <div className="text-lg font-semibold">{feature.text}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
