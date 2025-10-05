import React from 'react';
import { Heart, Star, Sparkles, Shield, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';

export default function SupportSection() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200 mb-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full mb-4">
          <Heart className="text-white" size={32} fill="white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-3">
          Support Independent Health Tech
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          AuthentiCare is free for everyone. Help us stay independent, ad-free, and focused on your health.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-3">
            <Shield className="text-white" size={24} />
          </div>
          <h3 className="font-bold text-slate-900 mb-2">Stay Independent</h3>
          <p className="text-sm text-slate-600">
            No ads, no data selling, no corporate influence. Just science-backed health insights.
          </p>
        </div>

        <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
          <div className="w-12 h-12 bg-gradient-to-br from-brand-purple to-teal-500 rounded-xl flex items-center justify-center mb-3">
            <TrendingUp className="text-white" size={24} />
          </div>
          <h3 className="font-bold text-slate-900 mb-2">Fund Research</h3>
          <p className="text-sm text-slate-600">
            Your support helps us integrate more data sources and improve AI predictions.
          </p>
        </div>

        <div className="p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border border-violet-200">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mb-3">
            <Users className="text-white" size={24} />
          </div>
          <h3 className="font-bold text-slate-900 mb-2">Help Others</h3>
          <p className="text-sm text-slate-600">
            Keep the platform free for everyone, especially those who can't afford it.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[
          { icon: Heart, name: 'Supporter', amount: 10, color: 'from-blue-500 to-cyan-500' },
          { icon: Star, name: 'Contributor', amount: 20, color: 'from-brand-purple to-teal-500' },
          { icon: Sparkles, name: 'Champion', amount: 35, color: 'from-violet-500 to-purple-500' }
        ].map((tier) => {
          const Icon = tier.icon;
          const isSelected = selectedAmount === tier.amount;

          return (
            <button
              key={tier.amount}
              onClick={() => setSelectedAmount(tier.amount)}
              className={`p-6 rounded-xl border-2 transition-all hover:shadow-lg ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${tier.color} rounded-xl flex items-center justify-center mb-3 mx-auto`}>
                <Icon className="text-white" size={24} />
              </div>
              <div className={`text-2xl font-bold mb-1 ${isSelected ? 'text-brand-purple' : 'text-slate-900'}`}>
                💙 ${tier.amount}
              </div>
              <div className="font-semibold text-slate-900 mb-1">{tier.name}</div>
              <div className="text-sm text-slate-600">per year</div>
            </button>
          );
        })}
      </div>

      <div className="text-center mb-6">
        <button
          disabled={!selectedAmount}
          className="px-8 py-4 bg-gradient-to-r from-brand-purple to-brand-yellow text-white rounded-full text-lg font-semibold hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {selectedAmount ? `Donate $${selectedAmount}/year` : 'Select an amount'}
        </button>
      </div>

      <div className="bg-slate-50 rounded-xl p-6 mb-6">
        <h4 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wide">Donation Policy:</h4>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>• Donations are 100% voluntary - you have full access whether you donate or not</li>
          <li>• All donations are non-refundable</li>
          <li>• Recurring donations are charged annually ($10, $20, or $35/year)</li>
          <li>• You can cancel recurring donations anytime - no access will be lost</li>
          <li>• After canceling, you will not be charged again</li>
          <li>• Your donations help us build and improve the app for everyone</li>
        </ul>
      </div>

      <div className="flex items-center justify-center gap-6 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-brand-purple" />
          <span>Secure payment</span>
        </div>
        <div className="flex items-center gap-2">
          <Heart size={16} className="text-brand-purple" />
          <span>Stop anytime</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-brand-purple" />
          <span>100% independent</span>
        </div>
      </div>

      <div className="text-center mt-6">
        <button className="text-brand-purple hover:text-brand-purple font-semibold text-sm">
          Manage existing donations →
        </button>
      </div>
    </div>
  );
}
