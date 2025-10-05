import React from 'react';
import { Heart, Star, Sparkles } from 'lucide-react';

export default function Support() {
  const tiers = [
    { name: 'Supporter', price: '$10', color: 'from-blue-500 to-cyan-500', icon: Heart },
    { name: 'Contributor', price: '$20', color: 'from-brand-purple to-teal-500', icon: Star },
    { name: 'Champion', price: '$35', color: 'from-violet-500 to-purple-500', icon: Sparkles }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Heart className="text-brand-purple" size={32} fill="currentColor" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Support Independent Environmental Health Research
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We're proud to stay independent, ad-free, and community-funded. Your support helps us build better models, integrate more data sources, and keep Authenticai free for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {tiers.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-slate-200 hover:border-emerald-400"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${tier.color} rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 text-center mb-2">{tier.name}</h3>
                <div className="text-4xl font-bold text-center mb-6">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                    {tier.price}
                  </span>
                  <span className="text-slate-500 text-lg">/year</span>
                </div>
                <button className={`w-full py-3 bg-gradient-to-r ${tier.color} text-white rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105`}>
                  Support Now
                </button>
              </div>
            );
          })}
        </div>

        <div className="text-center space-y-2 text-slate-600">
          <p className="font-semibold">100% independent • Stop anytime • Encrypted & ethical</p>
        </div>
      </div>
    </section>
  );
}
