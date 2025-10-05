import React from 'react';
import { Heart, Users, Baby, Trophy } from 'lucide-react';

export default function ForEveryBreath() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Heart className="text-white" size={36} fill="white" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Designed for Every Breath
          </h2>
          <p className="text-xl text-blue-50 max-w-3xl mx-auto leading-relaxed">
            Whether you're managing asthma, living in a polluted city, or just want to feel better — Authenticai empowers you to take control of your environment.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Users, label: 'Families' },
            { icon: Trophy, label: 'Athletes' },
            { icon: Baby, label: 'Children' },
            { icon: Heart, label: 'Lung Care' }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all hover:-translate-y-1 border border-white/20"
              >
                <Icon className="mx-auto mb-3" size={40} />
                <div className="text-lg font-semibold">{item.label}</div>
              </div>
            );
          })}
        </div>

        <div className="text-center space-y-4">
          <p className="text-2xl font-semibold">
            For families, athletes, children, and anyone who cares about their lungs
          </p>
          <p className="text-xl text-blue-50">
            Because clean air is not a luxury.
          </p>
          <p className="text-3xl font-bold mt-8">
            Every breath counts. Authenticai makes each one safer.
          </p>
        </div>
      </div>
    </section>
  );
}
